# HoopCraft Pro + RevenueCat

## Install (already done)

```bash
cd apps/mobile
npx expo install react-native-purchases react-native-purchases-ui
```

## Env

```bash
EXPO_PUBLIC_REVENUECAT_API_KEY=test_...          # Test Store (both platforms)
# later:
# EXPO_PUBLIC_REVENUECAT_IOS_KEY=appl_...
# EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=goog_...
EXPO_PUBLIC_REVENUECAT_ENTITLEMENT_ID=Hoopcraft Pro
```

## RevenueCat dashboard setup

1. **Entitlement** identifier: `Hoopcraft Pro` (exact — matches the app)
2. **Products / packages**
   - Monthly package id: `monthly`
   - Yearly package id: `yearly`
3. **Offering** `default` with both packages attached
4. **Paywall** — design one in RevenueCat and attach to the default offering
5. **Customer Center** — enable in RevenueCat (Settings uses it for “Manage subscription”)
6. **Webhook** → `https://hoopcraft-api.vercel.app/webhooks/revenuecat`  
   Authorization = `REVENUECAT_WEBHOOK_SECRET` from root `.env`

## App behavior

| Entry | What happens |
|---|---|
| `/paywall` | Opens native RC Paywall (fallback cards for yearly/monthly) |
| Settings → View plans | `presentPaywallIfNeeded('Hoopcraft Pro')` |
| Settings → Manage (Pro) | `presentCustomerCenter()` |
| Locked Learn / Call It limit | Routes to `/paywall` |

`Purchases.logIn(supabaseUserId)` ties store purchases to your Supabase user so the webhook can unlock cloud Pro.

## Test

RevenueCat paywalls **do not run in the browser or Expo Go**. You need a development client:

```bash
cd apps/mobile
npx expo install expo-dev-client
# Android device/emulator (recommended on Windows):
eas build -p android --profile development
# After install:
npx expo start --dev-client
```

Then: sign in → Settings → View plans → purchase via Test Store.

Confirm `GET /me/entitlement` becomes Pro after the webhook (or after RC customer info refresh).

| Runtime | Paywall / purchase |
|---|---|
| Browser (`expo start --web`) | Preview copy only — no IAP |
| Expo Go | Not supported for real paywalls |
| EAS development / preview build | Real RevenueCat Test Store / store billing |

## Free vs Pro (product)

| | Free | Pro |
|---|---|---|
| Catalog | 25 intros unlocked | All 108 |
| Call It | 1 round/day, max 5 Q | Unlimited |
| Progress | Local only | Cloud sync |
