export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  pricePerSqft: string;
  featured: boolean;
  badge?: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic Build',
    tagline: 'Essential',
    pricePerSqft: '₹1,550',
    featured: false,
    features: [
      'RCC framed structure with tested steel',
      'Standard ceramic & vitrified tile flooring',
      'Concealed wiring & standard plumbing',
      '1-year structural warranty',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Build',
    tagline: 'Balanced',
    pricePerSqft: '₹2,050',
    featured: true,
    badge: 'MOST CHOSEN',
    features: [
      'Everything in Basic Build',
      'Branded vitrified flooring & false ceiling',
      'Modular kitchen shell & premium fittings',
      '3-year structural warranty',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Build',
    tagline: 'Elevated',
    pricePerSqft: '₹2,750',
    featured: false,
    features: [
      'Everything in Standard Build',
      'Custom architectural 3D elevation',
      'Imported tiles, teak wood & designer fixtures',
      '5-year structural warranty',
    ],
  },
];
