import {
  BadgePercent,
  Brush,
  CalendarCheck,
  Gem,
  Heart,
  Scissors,
  Sparkles,
  Star,
  WandSparkles
} from "lucide-react";

export const site = {
  name: "Lumière",
  legalName: "Lumière Luxury Salon & Beauty",
  tagline: "Luxury Redefined",
  description:
    "Experience luxury beauty redefined. Book hair, nails, skin, and bridal services at Lumière.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumiere-beauty.com",
  phone: "+1 (212) 555-0188",
  email: "concierge@lumiere-beauty.com",
  address: "18 Rose Avenue, New York, NY 10012",
  hours: "Mon-Sat 9:00-20:00, Sun 10:00-18:00"
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/bridal", label: "Bridal" },
  { href: "/blog", label: "Blog" }
];

export const extraLinks = [
  { href: "/products", label: "Products" },
  { href: "/loyalty", label: "Rewards" },
  { href: "/gift-cards", label: "Gift Cards" }
];

export const images = {
  hero:
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=2200&q=85",
  stylistWork:
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=85",
  ai:
    "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=85",
  bridal:
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2200&q=85",
  products:
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=85"
};

export const signatureServices = [
  {
    icon: Scissors,
    name: "Hair",
    desc: "Cut, color and styling by master artisans",
    href: "/services"
  },
  {
    icon: Gem,
    name: "Nails",
    desc: "Gel, acrylics and precise nail art",
    href: "/services"
  },
  {
    icon: Sparkles,
    name: "Skin",
    desc: "Facials, peels and glow treatments",
    href: "/services"
  },
  {
    icon: Heart,
    name: "Bridal",
    desc: "Complete bridal beauty packages",
    href: "/bridal"
  }
];

export const serviceTabs = [
  {
    name: "Hair",
    services: [
      {
        name: "Signature Cut & Finish",
        duration: "60 min",
        price: "$85",
        description: "Face-framing cut, gloss finish and editorial blowout."
      },
      {
        name: "Dimensional Color",
        duration: "120 min",
        price: "$210",
        description: "Custom foil work, toner and bond-building treatment."
      },
      {
        name: "Balayage Atelier",
        duration: "180 min",
        price: "$340",
        description: "Hand-painted brightness with a soft grow-out."
      }
    ]
  },
  {
    name: "Nails",
    services: [
      {
        name: "Lumière Manicure",
        duration: "45 min",
        price: "$55",
        description: "Cuticle refinement, gel color and hand massage."
      },
      {
        name: "Sculpted Extensions",
        duration: "90 min",
        price: "$120",
        description: "Custom length, balanced structure and glossy finish."
      },
      {
        name: "Art Detail Set",
        duration: "75 min",
        price: "$95",
        description: "Minimal or statement nail art tailored to your look."
      }
    ]
  },
  {
    name: "Skin",
    services: [
      {
        name: "Radiance Facial",
        duration: "60 min",
        price: "$140",
        description: "Cleanse, exfoliation, custom mask and LED finish."
      },
      {
        name: "Soft Peel Ritual",
        duration: "45 min",
        price: "$125",
        description: "Gentle resurfacing for a polished, even glow."
      },
      {
        name: "Hydration Infusion",
        duration: "75 min",
        price: "$170",
        description: "Barrier repair, massage and plumping serum infusion."
      }
    ]
  },
  {
    name: "Waxing",
    services: [
      {
        name: "Brow Design",
        duration: "25 min",
        price: "$38",
        description: "Shape mapping, wax and precision tweeze."
      },
      {
        name: "Full Face",
        duration: "40 min",
        price: "$68",
        description: "Gentle wax service with calming finish."
      },
      {
        name: "Body Smooth",
        duration: "60 min",
        price: "$95",
        description: "Flexible body waxing packages for smooth skin."
      }
    ]
  },
  {
    name: "Bridal",
    services: [
      {
        name: "Trial Session",
        duration: "120 min",
        price: "$180",
        description: "Hair or makeup direction before the wedding day."
      },
      {
        name: "Wedding Day Hair",
        duration: "90 min",
        price: "$260",
        description: "Polished, camera-ready bridal styling."
      },
      {
        name: "On-Site Touch-Up",
        duration: "4 hr",
        price: "$420",
        description: "Artist support for ceremony and portraits."
      }
    ]
  }
];

export const stylists = [
  {
    id: "amira",
    name: "Amira Vale",
    title: "Senior Colorist",
    specialties: ["Hair", "Balayage", "Color"],
    experience: 12,
    instagram: "@amiravale",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
    bio: "Known for luminous brunettes, creamy blondes and quietly expensive finishes."
  },
  {
    id: "celine",
    name: "Celine Noor",
    title: "Bridal Lead",
    specialties: ["Bridal", "Hair", "Makeup"],
    experience: 10,
    instagram: "@celinenoorglam",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85",
    bio: "Creates composed, long-wearing bridal beauty for refined celebrations."
  },
  {
    id: "mara",
    name: "Mara Stone",
    title: "Skin Therapist",
    specialties: ["Skin", "Facials", "Peels"],
    experience: 8,
    instagram: "@maraskin",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    bio: "Balances clinical treatments with a spa-grade sense of calm."
  },
  {
    id: "ivy",
    name: "Ivy Chen",
    title: "Nail Artist",
    specialties: ["Nails", "Art", "Gel"],
    experience: 7,
    instagram: "@ivychennails",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
    bio: "Builds clean structure, glossy sets and delicate design details."
  },
  {
    id: "noelle",
    name: "Noelle Hart",
    title: "Texture Specialist",
    specialties: ["Hair", "Curly", "Treatments"],
    experience: 11,
    instagram: "@noelletexture",
    image:
      "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=900&q=85",
    bio: "Specializes in healthy texture, shape and soft movement."
  },
  {
    id: "sana",
    name: "Sana Reed",
    title: "Brow & Wax Expert",
    specialties: ["Waxing", "Skin", "Brows"],
    experience: 6,
    instagram: "@sanareedbeauty",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=85",
    bio: "Shapes balanced brows and smooth services with careful prep."
  }
];

export const testimonials = [
  {
    quote: "The color looks expensive, soft and exactly like the reference.",
    name: "Nadia R.",
    service: "Balayage",
    avatar:
      "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=300&q=80"
  },
  {
    quote: "My bridal trial felt thoughtful from the first minute.",
    name: "Eleanor M.",
    service: "Bridal",
    avatar:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=300&q=80"
  },
  {
    quote: "The facial was calm, precise and gave me visible glow.",
    name: "Priya S.",
    service: "Skin",
    avatar:
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=300&q=80"
  },
  {
    quote: "Best manicure I have had in New York. Impeccable finish.",
    name: "Clara W.",
    service: "Nails",
    avatar:
      "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=300&q=80"
  }
];

export const galleryItems = [
  ["Hair Color", "Amira Vale", "photo-1519699047748-de8e457a634e"],
  ["Bridal", "Celine Noor", "photo-1519225421980-715cb0215aed"],
  ["Nails", "Ivy Chen", "photo-1604654894610-df63bc536371"],
  ["Skin", "Mara Stone", "photo-1570172619644-dfd03ed5d881"],
  ["Haircut", "Noelle Hart", "photo-1560066984-138dadb4c035"],
  ["Extensions", "Amira Vale", "photo-1522335789203-aabd1fc54bc9"],
  ["Hair Color", "Noelle Hart", "photo-1512316609839-ce289d3eba0a"],
  ["Bridal", "Celine Noor", "photo-1487412947147-5cebf100ffc2"],
  ["Nails", "Ivy Chen", "photo-1610992015732-2449b76344bc"],
  ["Skin", "Mara Stone", "photo-1512290923902-8a9f81dc236c"],
  ["Haircut", "Amira Vale", "photo-1521590832167-7bcbfaa6381f"],
  ["Bridal", "Celine Noor", "photo-1469371670807-013ccf25f16a"],
  ["Hair Color", "Noelle Hart", "photo-1562322140-8baeececf3df"],
  ["Nails", "Ivy Chen", "photo-1522337360788-8b13dee7a37e"],
  ["Skin", "Mara Stone", "photo-1598440947619-2c35fc9aa908"],
  ["Extensions", "Amira Vale", "photo-1544717305-2782549b5136"]
].map(([tag, stylist, id], index) => ({
  id: `look-${index + 1}`,
  tag,
  stylist,
  image: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`,
  height: index % 3 === 0 ? "tall" : index % 3 === 1 ? "medium" : "short"
}));

export const products = [
  {
    id: "gloss",
    name: "Mirror Gloss Oil",
    brand: "Lumière Lab",
    price: 42,
    category: "Hair",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "cream",
    name: "Barrier Veil Cream",
    brand: "Aure Skin",
    price: 68,
    category: "Skin",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1629198735660-e39ea93f5c18?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "mask",
    name: "Honey Repair Mask",
    brand: "Maison Hair",
    price: 54,
    category: "Hair",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "serum",
    name: "Rose Peptide Serum",
    brand: "Aure Skin",
    price: 88,
    category: "Skin",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "polish",
    name: "Atelier Gel Polish",
    brand: "Lumière Lab",
    price: 26,
    category: "Nails",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "spray",
    name: "Soft Hold Mist",
    brand: "Maison Hair",
    price: 36,
    category: "Hair",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=85"
  }
];

export const bridalPackages = [
  {
    name: "Essentials",
    price: "From $299",
    includes: ["Bridal Hair", "Natural Makeup", "Trial Session", "Touch-up Kit"]
  },
  {
    name: "Signature",
    price: "From $499",
    badge: "Most Popular",
    includes: [
      "Bridal Hair",
      "Full Glam Makeup",
      "Trial Session",
      "Airbrush Option",
      "Bridesmaid Discount",
      "Touch-up Artist"
    ]
  },
  {
    name: "Lumière Elite",
    price: "From $799",
    includes: [
      "Everything in Signature",
      "Nail Treatment",
      "Skin Prep Facial",
      "Champagne Service",
      "On-site Touch-up",
      "Getting-Ready Photography"
    ]
  }
];

export const rewardTiers = [
  {
    name: "Pearl",
    threshold: "0-499 pts",
    color: "#E8E0D5",
    benefits: ["5% off services", "Birthday gift", "Early booking access"]
  },
  {
    name: "Rose",
    threshold: "500-1499 pts",
    color: "#B76E79",
    benefits: [
      "10% off services",
      "Free treatment quarterly",
      "Exclusive events access",
      "Priority booking"
    ]
  },
  {
    name: "Gold",
    threshold: "1500+ pts",
    color: "#C9A96E",
    benefits: [
      "15% off everything",
      "Monthly complimentary service",
      "Personal stylist concierge",
      "VIP lounge access"
    ]
  }
];

export const posts = [
  {
    slug: "winter-hair-color-guide",
    category: "Hair Tips",
    title: "The Quiet Luxury Hair Color Guide",
    excerpt: "How to choose soft dimension, gloss and tone for an expensive finish.",
    author: "Amira Vale",
    date: "2026-02-14",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "bridal-beauty-timeline",
    category: "Bridal Beauty",
    title: "A 12-Week Bridal Beauty Timeline",
    excerpt: "Your complete skin, hair and nail plan before the aisle.",
    author: "Celine Noor",
    date: "2026-03-01",
    readTime: "8 min",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "skin-barrier-reset",
    category: "Skincare",
    title: "Resetting Your Skin Barrier Without Overdoing It",
    excerpt: "Gentle rituals for glow, comfort and long-term skin health.",
    author: "Mara Stone",
    date: "2026-03-18",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "minimal-nail-trends",
    category: "Nail Trends",
    title: "Minimal Nail Trends That Still Feel Special",
    excerpt: "Fresh shapes, sheer tones and details with restraint.",
    author: "Ivy Chen",
    date: "2026-04-02",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1400&q=85"
  }
];

export const bookingServices = [
  { name: "Signature Cut & Finish", category: "Hair", price: 85, duration: "60 min" },
  { name: "Dimensional Color", category: "Hair", price: 210, duration: "120 min" },
  { name: "Balayage Atelier", category: "Hair", price: 340, duration: "180 min" },
  { name: "Lumière Manicure", category: "Nails", price: 55, duration: "45 min" },
  { name: "Radiance Facial", category: "Skin", price: 140, duration: "60 min" },
  { name: "Wedding Day Hair", category: "Bridal", price: 260, duration: "90 min" }
];

export const bookingSteps = [
  { name: "Service", icon: Brush },
  { name: "Stylist", icon: WandSparkles },
  { name: "Date", icon: CalendarCheck },
  { name: "Details", icon: BadgePercent },
  { name: "Confirm", icon: Star }
];
