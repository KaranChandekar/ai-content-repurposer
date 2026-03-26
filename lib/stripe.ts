import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    generationsPerMonth: 10,
    formatsPerGeneration: 3,
    features: [
      "10 generations per month",
      "Up to 3 formats per generation",
      "Basic brand voice",
      "7-day history",
    ],
  },
  pro: {
    name: "Pro",
    price: 19,
    generationsPerMonth: 100,
    formatsPerGeneration: 5,
    features: [
      "100 generations per month",
      "All 5 formats",
      "Advanced brand voice",
      "Unlimited history",
      "Priority support",
    ],
    monthlyPriceId: process.env.STRIPE_PRO_MONTHLY_PRICE_ID,
    yearlyPriceId: process.env.STRIPE_PRO_YEARLY_PRICE_ID,
  },
  team: {
    name: "Team",
    price: 49,
    generationsPerMonth: 500,
    formatsPerGeneration: 5,
    features: [
      "500 generations per month",
      "All 5 formats",
      "Team brand voice profiles",
      "Unlimited history",
      "Priority support",
      "API access",
    ],
    monthlyPriceId: process.env.STRIPE_TEAM_MONTHLY_PRICE_ID,
    yearlyPriceId: process.env.STRIPE_TEAM_YEARLY_PRICE_ID,
  },
} as const;

export async function createCheckoutSession(userId: string, priceId: string) {
  return stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing?canceled=true`,
    metadata: { userId },
  });
}

export async function createPortalSession(customerId: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing`,
  });
}
