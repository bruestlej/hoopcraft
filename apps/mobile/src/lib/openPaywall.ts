import { useCallback } from 'react';
import { router } from 'expo-router';
import { useAuth } from '../providers/AuthProvider';
import { alertPurchaseError, usePurchases } from '../providers/PurchasesProvider';

/**
 * Opens RevenueCat's native paywall when store billing is available.
 * Otherwise routes to the in-app `/paywall` fallback (web / Expo Go / signed-out).
 */
export function useOpenPaywall() {
  const { user } = useAuth();
  const { configured, presentPaywall, unavailableReason, offeringsError } = usePurchases();

  return useCallback(async () => {
    if (configured && user) {
      const result = await presentPaywall();
      if (result === null && offeringsError) {
        alertPurchaseError(offeringsError);
      }
      return;
    }
    if (user && unavailableReason) {
      alertPurchaseError(unavailableReason);
    }
    router.push('/paywall');
  }, [configured, user, presentPaywall, unavailableReason, offeringsError]);
}