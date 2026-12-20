export interface PricingPlan {
  id: "free" | "daily" | "weekly" | "monthly" | "annual" | "lifetime";
  name: string;
  priceInr: number;
  priceUsd: number;
  periodLabel: string;
  badge?: string;
  description: string;
  features: string[];
  /** Payment collection is disabled until explicit owner approval */
  checkoutEnabled: boolean;
}

export const MONETIZATION_CONFIG = {
  launchModeFree: true,
  paymentCollectionEnabled: false,
  futureGatewayPlaceholder: "razorpay_or_stripe_pending_approval",
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Community Free",
    priceInr: 0,
    priceUsd: 0,
    periodLabel: "Forever (Launch)",
    badge: "Active Now",
    description: "Full offline typing productivity & accessibility features.",
    features: [
      "100% offline Windows typing engine",
      "Unicode & Tamil (தமிழ்) support",
      "Code & multiline formatting",
      "Shift + Esc emergency stop",
      "Zero telemetry or keystroke logging",
    ],
    checkoutEnabled: false,
  },
  {
    id: "daily",
    name: "Daily Pass",
    priceInr: 19,
    priceUsd: 0.25,
    periodLabel: "/ day (Future)",
    description: "Short-term productivity pass for occasional workflows.",
    features: ["All Free features", "Priority support", "Cloud snippet sync (optional)"],
    checkoutEnabled: false,
  },
  {
    id: "weekly",
    name: "Weekly Pass",
    priceInr: 49,
    priceUsd: 0.6,
    periodLabel: "/ week (Future)",
    description: "Flexible 7-day pass for sprint projects.",
    features: ["All Free features", "Custom typing profiles", "Priority support"],
    checkoutEnabled: false,
  },
  {
    id: "monthly",
    name: "Monthly Pro",
    priceInr: 99,
    priceUsd: 1.2,
    periodLabel: "/ month (Future)",
    badge: "Most Affordable",
    description: "More affordable than competing tools, zero lock-in.",
    features: ["All Free features", "Unlimited saved profiles", "Multi-device sync (optional)"],
    checkoutEnabled: false,
  },
  {
    id: "annual",
    name: "Annual Pro",
    priceInr: 699,
    priceUsd: 8.5,
    periodLabel: "/ year (Future)",
    description: "Best value for year-round productivity & accessibility.",
    features: ["All Monthly Pro features", "Early access to beta builds", "Priority support"],
    checkoutEnabled: false,
  },
  {
    id: "lifetime",
    name: "Lifetime",
    priceInr: 1499,
    priceUsd: 18,
    periodLabel: "one-time (Future)",
    description: "Pay once, own forever—no recurring subscriptions.",
    features: ["All Pro features forever", "All future major updates", "Founding supporter badge"],
    checkoutEnabled: false,
  },
];
