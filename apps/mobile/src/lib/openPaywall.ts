import { useCallback } from 'react';
import { router } from 'expo-router';
import { alertPurchaseError, usePurchases } from '../providers/PurchasesProvider';

/**
 * Opens RevenueCat's native paywall when store billing is available.
 * Sign-in is optional (App Store 5.1.1(v)) — purchases are store-account based.
 * Otherwise routes to the in-app `/paywall` fallback (web / Expo Go).
 */
export function useOpenPaywall() {
  const { configured, presentPaywall, unavailableReason, offeringsError } = usePurchases();

  return useCallback(async () => {
    if (configured) {
      const result = await presentPaywall();
      if (result === null && offeringsError) {
        alertPurchaseError(offeringsError);
      }
      return;
    }
    if (unavailableReason) {
      alertPurchaseError(unavailableReason);
    }
    router.push('/paywall');
  }, [configured, presentPaywall, unavailableReason, offeringsError]);
}