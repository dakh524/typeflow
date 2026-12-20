export interface PricingPlan {
  id: "lifetime";
  name: string;
  priceInr: number;
  periodLabel: string;
  description: string;
  features: string[];
  /** Payment collection stays disabled until payment gateway is connected */
  checkoutEnabled: boolean;
}

export const MONETIZATION_CONFIG = {
  paymentCollectionEnabled: true,
  razorpayPaymentPageUrl: "https://rzp.io/rzp/5dzDWEe",
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "lifetime",
    name: "Lifetime License",
    priceInr: 99,
    periodLabel: "one-time",
    description: "Pay once, use forever. Zero monthly or yearly subscriptions.",
    features: [
      "Full offline Windows typing engine",
      "Tamil & Unicode UTF-16 support",
      "Code IDE, Clean, and Human profiles",
      "Global hotkeys & Shift + Esc emergency stop",
      "All future v1.x updates included",
    ],
    checkoutEnabled: true,
  },
];
