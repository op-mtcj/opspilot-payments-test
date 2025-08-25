import { stripe } from "../../lib/stripe";
import { getBaseUrl } from "../../lib/utils";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  try {
    const priceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID;
    if (!priceId) {
      return res.status(400).json({ error: "Missing NEXT_PUBLIC_STRIPE_PRICE_ID" });
    }
    const base = getBaseUrl(req);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${base}/success`,
      cancel_url: `${base}/cancel`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
    });
    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Checkout error", err);
    return res.status(500).json({ error: "Stripe checkout error" });
  }
}
