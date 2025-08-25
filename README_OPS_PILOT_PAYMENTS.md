# Ops Pilot – Payments Test (Next.js + Stripe) for Netlify

## Required env vars (Site settings → Build & deploy → Environment)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx (or pk_live_xxx)
- STRIPE_SECRET_KEY=sk_test_xxx (or sk_live_xxx)
- NEXT_PUBLIC_STRIPE_PRICE_ID=price_… (your: price_1S07kMAs5rBGqZEZkFkeKy7W)
- STRIPE_WEBHOOK_SECRET=whsec_… (your: whsec_AZ6oaaYgm2AwwDZHJ9WPSs7aYRX5OVRe)

## Deploy
1) Upload this zip to a **new** Netlify site (manual deploy is fine).
2) Set env vars above and redeploy if needed.
3) In Stripe (same mode you chose keys from), set webhook endpoint to:
   https://YOUR-SITE.netlify.app/api/stripe/webhook

## Test
- Use test card 4242 4242 4242 4242 in Checkout
- After success, see webhook logs in Netlify functions/logs
 
