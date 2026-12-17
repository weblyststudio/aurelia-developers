/**
 * Central config for the Aurelia Developers & Estate demo.
 * All WhatsApp links go to Weblyst Studio. For a client build, set
 * WHATSAPP_NUMBER to the client's number (international format, no "+").
 */
export const WHATSAPP_NUMBER = "923059948787";

/** Public address used for link previews and the canonical URL. */
export const SITE_URL = "https://aurelia-developers-weblyst.vercel.app";

export const BRAND = {
  name: "Aurelia",
  full: "Aurelia Developers & Estate",
  tagline:
    "Premier Living & High-Yield Real Estate Investments Across Lahore, Islamabad & Bahawalpur",
};

/** The agency that built this demo — used by the navbar "website like this" button. */
export const AGENCY = {
  name: "Weblyst Studio",
  whatsapp: WHATSAPP_NUMBER,
  message: "Hi Weblyst Studio, I am interested.",
};

export function waLink(message: string, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Opens WhatsApp; falls back to same-tab navigation when popups are blocked (common in FB/IG in-app browsers). */
export function openWhatsApp(message: string): void {
  const url = waLink(message);
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) window.location.href = url;
}

/** South-Asian digit grouping: 8500000 -> "85,00,000" */
export function groupPK(value: number): string {
  const s = Math.round(value).toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last3}`;
}

/** "PKR 85,00,000" under one crore, "PKR 1.45 Crore" above. */
export function formatPKR(value: number): string {
  if (value >= 10_000_000) {
    // Round via whole lakhs to avoid float truncation (1.595 -> 1.6, not 1.59)
    const crore = (Math.round(value / 100_000) / 100).toFixed(2).replace(/\.?0+$/, "");
    return `PKR ${crore} Crore`;
  }
  return `PKR ${groupPK(value)}`;
}

export const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#calculator", label: "Payment Calculator" },
  { href: "#listings", label: "Featured Listings" },
  { href: "#why-invest", label: "Why Invest" },
  { href: "#contact", label: "Contact" },
] as const;

export type PlotSize = {
  id: string;
  label: string;
  area: string;
  base: number;
};

export const PLOT_SIZES: PlotSize[] = [
  { id: "5m", label: "5 Marla", area: "1,125 sq ft", base: 8_500_000 },
  { id: "10m", label: "10 Marla", area: "2,250 sq ft", base: 14_500_000 },
  { id: "1k", label: "1 Kanal", area: "4,500 sq ft", base: 27_500_000 },
  { id: "2kc", label: "2 Kanal Commercial", area: "9,000 sq ft", base: 95_000_000 },
];

export type Tier = {
  id: string;
  label: string;
  note: string;
  premium: number;
};

export const TIERS: Tier[] = [
  { id: "std", label: "Standard Residential", note: "Base price", premium: 0 },
  { id: "corner", label: "Corner / Park Facing", note: "+10%", premium: 0.1 },
  { id: "blvd", label: "Main Boulevard Commercial", note: "+25%", premium: 0.25 },
];

/** Plan split: 20% booking, 10% confirmation, 40% over 48 months, 30% over 8 half-yearly balloons. */
export const PLAN = {
  down: 0.2,
  confirmation: 0.1,
  monthlyShare: 0.4,
  months: 48,
  balloonShare: 0.3,
  balloons: 8,
};

export type ListingCategory = "Residential Plots" | "Luxury Villas" | "Commercial";

export type Listing = {
  id: string;
  title: string;
  location: string;
  city: string;
  category: ListingCategory;
  size: string;
  price: number;
  status: string;
  statusTone: "ready" | "booking" | "construction";
  image: string;
  features: string[];
};

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`;

export const LISTINGS: Listing[] = [
  {
    id: "dha9-10m",
    title: "Prism Block Residential Plot",
    location: "DHA Phase 9 Prism",
    city: "Lahore",
    category: "Residential Plots",
    size: "10 Marla",
    price: 16_500_000,
    status: "Possession Ready",
    statusTone: "ready",
    image: u("photo-1500382017468-9049fed747ef"),
    features: ["Near Ring Road", "Park Facing"],
  },
  {
    id: "bahria-enclave-villa",
    title: "Hillside Contemporary Villa",
    location: "Bahria Enclave",
    city: "Islamabad",
    category: "Luxury Villas",
    size: "1 Kanal",
    price: 78_000_000,
    status: "Ready to Move",
    statusTone: "ready",
    image: u("photo-1613490493576-7fde63acd811"),
    features: ["6 Bed", "Margalla View"],
  },
  {
    id: "dha-bwp-5m",
    title: "Sector A Residential Plot",
    location: "DHA Bahawalpur",
    city: "Bahawalpur",
    category: "Residential Plots",
    size: "5 Marla",
    price: 6_200_000,
    status: "Booking Open",
    statusTone: "booking",
    image: u("photo-1560518883-ce09059eeffa"),
    features: ["4-Year Plan", "Gated Sector"],
  },
  {
    id: "gulberg-commercial",
    title: "Aurelia Heights Office Floor",
    location: "Gulberg Greens",
    city: "Islamabad",
    category: "Commercial",
    size: "8 Marla",
    price: 42_000_000,
    status: "Under Construction",
    statusTone: "construction",
    image: u("photo-1486406146926-c627a92ad1ab"),
    features: ["Rental Yield 9%", "Expressway Access"],
  },
  {
    id: "dha6-villa",
    title: "Signature Modern Villa",
    location: "DHA Phase 6",
    city: "Lahore",
    category: "Luxury Villas",
    size: "1 Kanal",
    price: 125_000_000,
    status: "Ready to Move",
    statusTone: "ready",
    image: u("photo-1600596542815-ffad4c1539a9"),
    features: ["5 Bed", "Basement & Pool"],
  },
  {
    id: "dha-bwp-commercial",
    title: "Main Boulevard Commercial Plot",
    location: "DHA Bahawalpur",
    city: "Bahawalpur",
    category: "Commercial",
    size: "4 Marla",
    price: 29_000_000,
    status: "Possession 2027",
    statusTone: "construction",
    image: u("photo-1545324418-cc1a3fa10c00"),
    features: ["Boulevard Facing", "Ground + 4"],
  },
];

export const HERO_IMAGE = u("photo-1600585154340-be6161a56a0c");
export const CONTACT_IMAGE = u("photo-1600607687939-ce8a6c25118c");
