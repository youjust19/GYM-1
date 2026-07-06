/**
 * Centralized copy + data for the AXXORA "3D scroll" cinematic site.
 * Swap the `image` placeholder URLs (picsum.photos seeds) for real
 * Higgsfield-generated cinematic stills/video once available — see README.
 */

export const placeholderImg = (seed: string, w = 1600, h = 900) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale`;

export const siteMeta = {
  name: "AXXORA",
  tagline: "Fitness in My DNA",
  subheading: "India's First Longevity Club",
  description:
    "AXXORA is India's first longevity club — redefining fitness through longevity science, AI-driven wellness, recovery, and bio-optimization.",
};

export const trainingZones = [
  { name: "Strength Zone", seed: "axxora-strength" },
  { name: "Functional Zone", seed: "axxora-functional" },
  { name: "HIIT Arena", seed: "axxora-hiit" },
  { name: "Recovery Area", seed: "axxora-recovery" },
  { name: "Mobility Studio", seed: "axxora-mobility" },
  { name: "AI Body Scan Station", seed: "axxora-bodyscan" },
];

export const longevityPillars = [
  "Strength Training",
  "Recovery",
  "Nutrition",
  "AI Health Analysis",
  "Sleep Optimization",
  "Hormonal Health",
  "Biohacking",
  "Cryotherapy",
  "Hyperbaric Oxygen Therapy",
  "Red Light Therapy",
  "IV Therapy",
  "Longevity Diagnostics",
];

export const experienceServices = [
  { title: "AI Body Composition Analysis", seed: "axxora-ai-scan" },
  { title: "Elite Personal Coaching", seed: "axxora-coaching" },
  { title: "Functional Strength", seed: "axxora-functional-strength" },
  { title: "Performance Training", seed: "axxora-performance" },
  { title: "Recovery Lounge", seed: "axxora-recovery-lounge" },
  { title: "Cryotherapy", seed: "axxora-cryo" },
  { title: "Hyperbaric Oxygen Therapy", seed: "axxora-hyperbaric" },
  { title: "Red Light Therapy", seed: "axxora-redlight" },
  { title: "Longevity Assessments", seed: "axxora-assessment" },
  { title: "Hormonal Optimization", seed: "axxora-hormonal" },
  { title: "Nutrition Coaching", seed: "axxora-nutrition" },
];

export const scienceCallouts = [
  "AI Health Intelligence",
  "Medical-grade Recovery",
  "Precision Nutrition",
  "Movement Optimization",
  "Performance Tracking",
  "Recovery Analytics",
  "Biological Age Monitoring",
  "Wearable Integrations",
];

export const membershipTiers = [
  {
    name: "Founding Member",
    price: "₹1,25,000",
    period: "/ year",
    perks: ["Lifetime founding rate", "Priority booking", "AI longevity dashboard"],
  },
  {
    name: "Elite",
    price: "₹85,000",
    period: "/ year",
    perks: ["Unlimited access", "Quarterly bio-age scan", "Recovery suite access"],
    featured: true,
  },
  {
    name: "Executive",
    price: "₹55,000",
    period: "/ year",
    perks: ["Priority classes", "Monthly consultation", "Nutrition coaching"],
  },
  {
    name: "Corporate",
    price: "Custom",
    period: "",
    perks: ["Team wellness plans", "On-site assessments", "Dedicated concierge"],
  },
];

export const resultsStats = [
  { value: 95, suffix: "%", label: "Member Retention" },
  { value: 4.9, suffix: "★", label: "Member Satisfaction", decimals: 1 },
  { value: 100, suffix: "%", label: "AI Health Tracking" },
  { value: 12, suffix: "+", label: "Longevity Programs" },
];

export const clubTourRooms = [
  { name: "Reception", seed: "axxora-reception" },
  { name: "Strength Zone", seed: "axxora-strength-2" },
  { name: "Cardio Zone", seed: "axxora-cardio" },
  { name: "Recovery Lounge", seed: "axxora-lounge" },
  { name: "Cryotherapy", seed: "axxora-cryo-2" },
  { name: "Hyperbaric Chamber", seed: "axxora-chamber" },
  { name: "Recovery Café", seed: "axxora-cafe" },
  { name: "Consultation Rooms", seed: "axxora-consult" },
];

export const franchiseHighlights = [
  "India's First Longevity Club",
  "Premium Business Model",
  "High-Margin Membership Revenue",
  "AI-powered Operations",
  "Scalable Franchise System",
  "Medical Wellness + Fitness",
];

export const investorKpis = [
  { label: "Market Opportunity", value: "₹42,000 Cr", detail: "India wellness & longevity market by 2030" },
  { label: "Expansion Roadmap", value: "25 Clubs", detail: "Tier-1 & Tier-2 cities by Year 3" },
  { label: "Projected ROI", value: "3.2x", detail: "5-year franchise return profile" },
  { label: "Revenue Model", value: "4 Streams", detail: "Membership, Therapies, Diagnostics, Retail" },
];
