# Store legal & listing checklist

Public legal URLs (live):

- Privacy policy: https://hoopcraft-legal.vercel.app/privacy
- Account deletion: https://hoopcraft-legal.vercel.app/account-deletion

## In-app / backend (done)

- [x] Privacy policy link (Account + Settings)
- [x] Account deletion in Account screen
- [x] API `DELETE /account` removes Supabase user + cascaded progress (live on https://hoopcraft-api.vercel.app)
- [x] Hosted privacy + account-deletion pages on Vercel

## App Store Connect

- [ ] App Information → **Privacy Policy URL** = `https://hoopcraft-legal.vercel.app/privacy`
- [ ] App Privacy questionnaire — disclose:
  - Contact Info (email) — used for account
  - User Content / product interaction if asked about progress/quiz data
  - Linked to user identity; used for App Functionality
  - Not used for tracking
- [ ] Age rating questionnaire
- [ ] Screenshots (6.7", 6.5", and/or required sizes for your targets)
- [ ] Description, keywords, support URL, marketing URL (optional)
- [ ] Confirm Account → Delete account works on the TestFlight build

## Google Play Console

- [ ] Store listing → **Privacy policy** = `https://hoopcraft-legal.vercel.app/privacy`
- [ ] **Data safety** form — collect: email, app activity/progress; shared with Supabase/Vercel as service providers; not sold; encryption in transit
- [ ] **Account deletion** URL = `https://hoopcraft-legal.vercel.app/account-deletion`
- [ ] Content rating questionnaire
- [ ] Screenshots + feature graphic
- [ ] Confirm in-app Delete account on an internal testing build

## Contact email

Public support email: `jrbruestle@gmail.com` (set in `apps/legal/*.html`).
