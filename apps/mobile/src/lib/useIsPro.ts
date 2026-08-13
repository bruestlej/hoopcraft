import { useEntitlement } from './api';
import { usePurchases } from '../providers/PurchasesProvider';

/** Pro from the HoopCraft account *or* the store receipt on this device. */
export function useIsPro(): boolean {
  const { data: entitlement } = useEntitlement();
  const { isProFromStore } = usePurchases();
  return Boolean(entitlement?.isPro || isProFromStore);
}
