import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Alert, Platform } from 'react-native';
import Constants from 'expo-constants';
import { useQueryClient } from '@tanstack/react-query';
import Purchases, {
  LOG_LEVEL,
  PURCHASES_ERROR_CODE,
  type CustomerInfo,
  type PurchasesError,
  type PurchasesOffering,
  type PurchasesPackage,
} from 'react-native-purchases';
import RevenueCatUI, { PAYWALL_RESULT } from 'react-native-purchases-ui';
import { useAuth } from './AuthProvider';

/**
 * Must match the RevenueCat entitlement **identifier**
 * (display name can be "HoopCraft Pro").
 */
export const PRO_ENTITLEMENT_ID =
  process.env.EXPO_PUBLIC_REVENUECAT_ENTITLEMENT_ID?.trim() || 'Hoopcraft Pro';

export function isExpoGo(): boolean {
  return Constants.appOwnership === 'expo';
}

/** Why native store billing / RC paywalls are unavailable in this runtime. */
export function billingUnavailableReason(): string | null {
  if (Platform.OS === 'web') {
    return 'RevenueCat paywalls and Test Store purchases do not run in the browser. Use an iOS/Android development build (not Expo Go).';
  }
  if (isExpoGo()) {
    return 'Expo Go cannot show the real RevenueCat paywall. Install a development build (EAS profile “development”), then open the project with npx expo start --dev-client.';
  }
  if (!revenueCatApiKey()) {
    return (
      'This build is missing the RevenueCat SDK key. Add EXPO_PUBLIC_REVENUECAT_IOS_KEY ' +
      '(or EXPO_PUBLIC_REVENUECAT_API_KEY) to EAS production env, then rebuild.'
    );
  }
  return null;
}

function notify(title: string, message: string) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
}

type PurchasesContextValue = {
  ready: boolean;
  configured: boolean;
  /** Non-null when paywalls/purchases cannot run in this environment. */
  unavailableReason: string | null;
  /** Non-null when the SDK configured but offerings/products failed to load. */
  offeringsError: string | null;
  customerInfo: CustomerInfo | null;
  offering: PurchasesOffering | null;
  monthlyPackage: PurchasesPackage | null;
  yearlyPackage: PurchasesPackage | null;
  isProFromStore: boolean;
  restore: () => Promise<string | null>;
  purchasePackage: (pkg: PurchasesPackage) => Promise<string | null>;
  refreshCustomerInfo: () => Promise<CustomerInfo | null>;
  refreshOfferings: () => Promise<void>;
  /** Native RevenueCat paywall (Test Store / App Store / Play). */
  presentPaywall: () => Promise<PAYWALL_RESULT | null>;
  /** Only shows if HoopCraft Pro is not active. */
  presentPaywallIfNeeded: () => Promise<PAYWALL_RESULT | null>;
  /** Manage / cancel / restore via RevenueCat Customer Center. */
  presentCustomerCenter: () => Promise<string | null>;
};

const PurchasesContext = createContext<PurchasesContextValue | null>(null);

function revenueCatApiKey(): string | null {
  // Test Store / shared key (starts with test_) — works for Expo preview + sandbox.
  const shared = process.env.EXPO_PUBLIC_REVENUECAT_API_KEY?.trim();
  if (shared) return shared;

  if (Platform.OS === 'ios') {
    return process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY?.trim() || null;
  }
  if (Platform.OS === 'android') {
    return process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY?.trim() || null;
  }
  return null;
}

export function hasActiveProEntitlement(info: CustomerInfo | null | undefined): boolean {
  if (!info) return false;
  const active = info.entitlements.active;
  if (active[PRO_ENTITLEMENT_ID]) return true;
  if (active.pro) return true;
  return Object.keys(active).some((id) => id.toLowerCase().includes('pro'));
}

function findPackage(
  offering: PurchasesOffering | null,
  kind: 'monthly' | 'yearly',
): PurchasesPackage | null {
  if (!offering) return null;
  const packages = offering.availablePackages;

  if (kind === 'yearly') {
    return (
      packages.find((p) => p.packageType === 'ANNUAL') ??
      packages.find((p) => p.identifier.toLowerCase() === 'yearly') ??
      packages.find((p) => p.product.identifier.toLowerCase().includes('year')) ??
      null
    );
  }

  return (
    packages.find((p) => p.packageType === 'MONTHLY') ??
    packages.find((p) => p.identifier.toLowerCase() === 'monthly') ??
    packages.find((p) => p.product.identifier.toLowerCase().includes('month')) ??
    null
  );
}

function purchaseErrorMessage(err: unknown): string | null {
  const purchasesError = err as PurchasesError;
  if (purchasesError?.userCancelled) return null;
  if (purchasesError?.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return null;
  if (err instanceof Error) return err.message;
  return 'Purchase failed.';
}

function invalidateEntitlementQueries(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: ['entitlement'] });
  queryClient.invalidateQueries({ queryKey: ['plays'] });
  queryClient.invalidateQueries({ queryKey: ['progress'] });
  queryClient.invalidateQueries({ queryKey: ['play'] });
}

export function PurchasesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [ready, setReady] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [offering, setOffering] = useState<PurchasesOffering | null>(null);
  const [offeringsError, setOfferingsError] = useState<string | null>(null);

  const apiKey = revenueCatApiKey();

  useEffect(() => {
    let alive = true;

    async function boot() {
      // Web: no Test Store / native paywall. Expo Go: Preview API only — skip real configure
      // so we don't pretend purchases work; require a dev client for paywalls.
      if (!apiKey || Platform.OS === 'web' || isExpoGo()) {
        setConfigured(false);
        setOfferingsError(null);
        setReady(true);
        return;
      }

      try {
        Purchases.setLogLevel(__DEV__ ? LOG_LEVEL.DEBUG : LOG_LEVEL.INFO);
        Purchases.configure({ apiKey });
        if (!alive) return;
        // Keep configured=true even if offerings fail — empty products is an ASC/RC
        // setup issue, not "SDK missing from this build".
        setConfigured(true);
      } catch (err) {
        console.warn('RevenueCat configure failed', err);
        if (!alive) return;
        setConfigured(false);
        setOfferingsError(err instanceof Error ? err.message : 'RevenueCat configure failed.');
        setReady(true);
        return;
      }

      try {
        const info = await Purchases.getCustomerInfo();
        if (!alive) return;
        setCustomerInfo(info);
      } catch (err) {
        console.warn('RevenueCat getCustomerInfo failed', err);
      }

      try {
        const offerings = await Purchases.getOfferings();
        if (!alive) return;
        const current = offerings.current ?? null;
        setOffering(current);
        if (!current || current.availablePackages.length === 0) {
          setOfferingsError(
            'No subscription products loaded from the App Store. In App Store Connect, finish Paid Apps / tax / banking, create monthly + yearly subscriptions, link them in RevenueCat’s default offering, then wait for products to propagate.',
          );
        } else {
          setOfferingsError(null);
        }
      } catch (err) {
        console.warn('RevenueCat getOfferings failed', err);
        if (!alive) return;
        setOffering(null);
        setOfferingsError(
          err instanceof Error
            ? err.message
            : 'Could not load subscription offerings from RevenueCat / App Store.',
        );
      } finally {
        if (alive) setReady(true);
      }
    }

    void boot();
    return () => {
      alive = false;
    };
  }, [apiKey]);

  useEffect(() => {
    if (!configured) return;

    let alive = true;
    async function syncUser() {
      try {
        if (user?.id) {
          const { customerInfo: info } = await Purchases.logIn(user.id);
          if (!alive) return;
          setCustomerInfo(info);
        } else {
          let loggedOutIdentifiedUser = false;
          try {
            await Purchases.logOut();
            loggedOutIdentifiedUser = true;
          } catch {
            // Already anonymous — keep this device's store purchases
          }
          // After signing out of HoopCraft, restore so Pro stays on this Apple/Google account.
          const info = loggedOutIdentifiedUser
            ? await Purchases.restorePurchases().catch(() => Purchases.getCustomerInfo())
            : await Purchases.getCustomerInfo();
          if (!alive) return;
          setCustomerInfo(info);
        }
        invalidateEntitlementQueries(queryClient);
      } catch (err) {
        console.warn('RevenueCat identity sync failed', err);
      }
    }

    void syncUser();
    return () => {
      alive = false;
    };
  }, [configured, user?.id, queryClient]);

  useEffect(() => {
    if (!configured) return;
    const listener = (info: CustomerInfo) => {
      setCustomerInfo(info);
      invalidateEntitlementQueries(queryClient);
    };
    Purchases.addCustomerInfoUpdateListener(listener);
    return () => {
      Purchases.removeCustomerInfoUpdateListener(listener);
    };
  }, [configured, queryClient]);

  const unavailableReason = billingUnavailableReason();

  const value = useMemo<PurchasesContextValue>(() => {
    const isProFromStore = hasActiveProEntitlement(customerInfo);
    const monthlyPackage = findPackage(offering, 'monthly');
    const yearlyPackage = findPackage(offering, 'yearly');

    return {
      ready,
      configured,
      unavailableReason,
      offeringsError,
      customerInfo,
      offering,
      monthlyPackage,
      yearlyPackage,
      isProFromStore,
      async refreshCustomerInfo() {
        if (!configured) return null;
        const info = await Purchases.getCustomerInfo();
        setCustomerInfo(info);
        return info;
      },
      async refreshOfferings() {
        if (!configured) return;
        try {
          const offerings = await Purchases.getOfferings();
          const current = offerings.current ?? null;
          setOffering(current);
          setOfferingsError(
            !current || current.availablePackages.length === 0
              ? 'No subscription products loaded from the App Store. Check App Store Connect products + RevenueCat offerings.'
              : null,
          );
        } catch (err) {
          setOffering(null);
          setOfferingsError(
            err instanceof Error ? err.message : 'Could not refresh subscription offerings.',
          );
        }
        const info = await Purchases.getCustomerInfo();
        setCustomerInfo(info);
      },
      async restore() {
        if (!configured) {
          return unavailableReason ?? 'Purchases are only available in an iOS/Android development build.';
        }
        try {
          const info = await Purchases.restorePurchases();
          setCustomerInfo(info);
          invalidateEntitlementQueries(queryClient);
          if (hasActiveProEntitlement(info)) return null;
          return 'No active HoopCraft Pro subscription found for this store account.';
        } catch (err) {
          return err instanceof Error ? err.message : 'Restore failed.';
        }
      },
      async purchasePackage(pkg) {
        if (!configured) {
          return unavailableReason ?? 'Purchases are only available in an iOS/Android development build.';
        }
        try {
          const { customerInfo: info } = await Purchases.purchasePackage(pkg);
          setCustomerInfo(info);
          invalidateEntitlementQueries(queryClient);
          if (hasActiveProEntitlement(info)) return null;
          return 'Purchase completed, but Pro is not active yet. Try Restore Purchases.';
        } catch (err) {
          return purchaseErrorMessage(err);
        }
      },
      async presentPaywall() {
        if (!configured) {
          notify(
            'HoopCraft Pro',
            unavailableReason ??
              'Store billing needs an iOS/Android development build with a RevenueCat API key.',
          );
          return null;
        }
        try {
          const result = await RevenueCatUI.presentPaywall({
            offering: offering ?? undefined,
            displayCloseButton: true,
          });
          const info = await Purchases.getCustomerInfo();
          setCustomerInfo(info);
          invalidateEntitlementQueries(queryClient);
          return result;
        } catch (err) {
          console.warn('presentPaywall failed', err);
          notify('HoopCraft Pro', err instanceof Error ? err.message : 'Could not open paywall.');
          return null;
        }
      },
      async presentPaywallIfNeeded() {
        if (!configured) {
          notify(
            'HoopCraft Pro',
            unavailableReason ??
              'Store billing needs an iOS/Android development build with a RevenueCat API key.',
          );
          return null;
        }
        try {
          const result = await RevenueCatUI.presentPaywallIfNeeded({
            requiredEntitlementIdentifier: PRO_ENTITLEMENT_ID,
            offering: offering ?? undefined,
            displayCloseButton: true,
          });
          const info = await Purchases.getCustomerInfo();
          setCustomerInfo(info);
          invalidateEntitlementQueries(queryClient);
          return result;
        } catch (err) {
          console.warn('presentPaywallIfNeeded failed', err);
          notify('HoopCraft Pro', err instanceof Error ? err.message : 'Could not open paywall.');
          return null;
        }
      },
      async presentCustomerCenter() {
        if (!configured) {
          return (
            unavailableReason ?? 'Customer Center is only available in an iOS/Android development build.'
          );
        }
        try {
          await RevenueCatUI.presentCustomerCenter();
          const info = await Purchases.getCustomerInfo();
          setCustomerInfo(info);
          invalidateEntitlementQueries(queryClient);
          return null;
        } catch (err) {
          return err instanceof Error ? err.message : 'Could not open Customer Center.';
        }
      },
    };
  }, [ready, configured, unavailableReason, offeringsError, customerInfo, offering, queryClient]);

  return <PurchasesContext.Provider value={value}>{children}</PurchasesContext.Provider>;
}

export function usePurchases() {
  const ctx = useContext(PurchasesContext);
  if (!ctx) throw new Error('usePurchases must be used within PurchasesProvider');
  return ctx;
}

export function alertPurchaseError(message: string | null) {
  if (!message) return;
  notify('HoopCraft Pro', message);
}

export { PAYWALL_RESULT };
