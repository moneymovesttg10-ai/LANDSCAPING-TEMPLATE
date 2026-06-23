// ============================================================
// MASTER BUSINESS CONFIGURATION
// To reuse this template for another business, edit ONLY this file.
// ============================================================

export const BUSINESS_CONFIG = {
  businessName: "Best Choice Landscaping & Lawn Care, LLC",
  tagline: "Affordable Prices, Pristine Results.",
  description:
    "Family owned and operated landscaping and lawn care company serving Philadelphia and surrounding areas. Affordable prices, pristine results.",
  phone: "(267)-864-1450",
  email: "estimates@bestchoicelandscaping.com",
  address: "3021 Knorr St, Philadelphia, PA 19149",
  license: "",

  // ── Colors ───────────────────────────────────────────────
  colors: {
    accent: "#10b981",
    accentDark: "#059669",
    accentLight: "#d1fae5",
  },

  // ── Hero ─────────────────────────────────────────────────
  hero: {
    headline: "Philadelphia's Top-Rated Choice for Precision Lawn Care & Landscaping",
    subheadline:
      "Family owned and operated. We strive to provide excellent customer service at an affordable price. Our work speaks for itself.",
    primaryCTA: "Get Your Free Estimate",
    secondaryCTA: "View Project Showcase",
    badge: "★★★★  4.3 Stars · 35+ Verified Local Reviews",
    trustIndicators: ["Free Estimates", "Family Owned & Operated", "Affordable Pricing"],
    backgroundImage: "/images/landscaped-yard.png",
  },

  // ── Trust Bar ────────────────────────────────────────────
  trustMetrics: [
    { label: "Google Business Rating", value: "4.3 ★" },
    { label: "Verified Reviews", value: "35+" },
    { label: "ServiceAgent Score", value: "7.1/10" },
    { label: "Business Structure", value: "Family Owned" },
  ],

  // ── Navbar ───────────────────────────────────────────────
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#gallery" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Service Areas", href: "#areas" },
    { label: "Contact", href: "#contact" },
  ],
  navBadge: "Family Owned & Operated · Affordable Prices",

  // ── Services ─────────────────────────────────────────────
  services: [
    {
      icon: "Leaf",
      title: "Premium Lawn Maintenance",
      description:
        "Expert mowing, edging, and full maintenance tailored for local grass types like Tall Fescue and Kentucky Bluegrass. Sharp blade cuts and full cleanup on every visit.",
      benefits: ["Weekly & bi-weekly plans", "Sharp blade precision cuts", "Full debris cleanup"],
    },
    {
      icon: "Layers",
      title: "Custom Landscaping & Design",
      description:
        "Seasonal cleanups, mulching, core aeration, and custom plant design to keep your property looking its best year-round. Fall aeration timed perfectly for local grass types.",
      benefits: ["Seasonal cleanups & mulching", "Core aeration & overseeding", "Affordable custom quotes"],
    },
    {
      icon: "Hammer",
      title: "Hardscaping & Custom Masonry",
      description:
        "Stone walkways, brickwork, retaining walls, and structural outdoor improvements built with durable materials for long-term value and curb appeal.",
      benefits: ["Stone walkways & brickwork", "Retaining walls", "Durable long-term materials"],
    },
  ],

  // ── Why Choose Us ────────────────────────────────────────
  whyUs: [
    {
      icon: "ShieldCheck",
      title: "Licensed & Insured",
      description: "Fully licensed in Pennsylvania with liability coverage. Your property is always protected.",
    },
    {
      icon: "Users",
      title: "Family Owned & Operated",
      description: "We treat every property like our own. Personal service and accountability on every job.",
    },
    {
      icon: "BadgeDollarSign",
      title: "Transparent Pricing",
      description: "Upfront, honest quotes based on your property scope. No hidden fees, ever.",
    },
    {
      icon: "Award",
      title: "Precision Results",
      description: "Sharp cuts, clean edges, and meticulous attention to detail that sets us apart.",
    },
    {
      icon: "Gem",
      title: "Local Expertise",
      description: "We know Philadelphia's grass types, soil, and seasons — and we plan every job around them.",
    },
    {
      icon: "ThumbsUp",
      title: "Satisfaction Guarantee",
      description: "If you're not happy, we come back and make it right. No questions asked.",
    },
  ],

  // ── Process ──────────────────────────────────────────────
  process: [
    {
      step: "01",
      title: "Request a Free Estimate",
      description:
        "Call or fill out our form. We'll schedule a convenient time to assess your property and discuss your goals.",
    },
    {
      step: "02",
      title: "Review Your Custom Plan",
      description:
        "We present a detailed proposal with scope, timeline, materials, and pricing — no surprises.",
    },
    {
      step: "03",
      title: "We Handle Everything",
      description:
        "Our crew arrives on time, completes the work to spec, and leaves your property spotless.",
    },
  ],

  // ── Gallery ──────────────────────────────────────────────
  gallery: [
    {
      image: "/images/landscaped-yard.png",
      title: "Premium Yard Transformation",
      category: "Landscaping",
    },
    {
      image: "/images/landscaped-yard.png",
      title: "Precision Lawn Care Cut",
      category: "Lawn Care",
    },
    {
      image: "/images/retaining-wall-steps.png",
      title: "Custom Structural Wall",
      category: "Masonry",
    },
    {
      image: "/images/luxury-patio-fire-pit.png",
      title: "Luxury Outdoor Living Space",
      category: "Hardscaping",
    },
  ],

  // ── Service Areas ────────────────────────────────────────
  serviceAreas: [
    "Philadelphia",
    "Northeast Philadelphia",
    "Bensalem",
    "Bustleton",
    "Torresdale",
    "Abington",
  ],

  // ── Testimonials ─────────────────────────────────────────
  testimonials: [
    {
      name: "Karen Hansen",
      location: "Philadelphia, PA",
      text: "Very professional and reliable. They set me up with an affordable bi-weekly plan and my lawn has never looked better. I highly recommend Best Choice Landscaping to anyone in the area!",
      rating: 5,
      verified: true,
    },
    {
      name: "MondoInMotion",
      location: "Northeast Philadelphia, PA",
      text: "My lawn looked absolutely perfect after they were done. Great pricing, very friendly crew, and they clearly take pride in their work. Highly recommend — will definitely be using them again.",
      rating: 5,
      verified: true,
    },
  ],

  // ── Formspree ────────────────────────────────────────────
  formspreeUrl: "",

  // ── FAQ Chat Widget ──────────────────────────────────────
  quickQuestions: [
    "When is lawn maintenance available?",
    "When should I aerate and overseed?",
    "How is pricing determined?",
    "Do you offer free estimates?",
  ],

  faqResponses: {
    "When is lawn maintenance available?":
      "We offer flexible weekly and bi-weekly lawn maintenance plans from late March through early November. We'll work with your schedule to find the best fit.",
    "When should I aerate and overseed?":
      "The best time for aeration and overseeding in our area is September. This timing aligns perfectly with local cool-season grasses like Tall Fescue and Kentucky Bluegrass for optimal results.",
    "How is pricing determined?":
      "Our pricing is always upfront, transparent, and based on the scope of your property. No hidden fees — what we quote is exactly what you pay.",
    "Do you offer free estimates?":
      "Yes! We provide completely free, no-obligation estimates for all services. Just fill out the form or give us a call at (267) 864-1450.",
  } as Record<string, string>,

  // ── Lead Form ────────────────────────────────────────────
  form: {
    heading: "Get Your Free Estimate",
    subheading: "Tell us about your project — we'll get back to you within 24 hours.",
    fields: {
      name: "Your Full Name",
      phone: "Phone Number",
      email: "Email Address",
      service: "Service Needed",
      details: "Project Details",
    },
    serviceOptions: [
      "Premium Lawn Maintenance",
      "Custom Landscaping & Design",
      "Hardscaping & Custom Masonry",
      "Seasonal Cleanup",
      "Core Aeration & Overseeding",
      "Other",
    ],
    submitLabel: "Send My Request",
  },

  // ── Social Links ─────────────────────────────────────────
  socialLinks: {
    facebook: "#",
    instagram: "#",
    google: "https://www.google.com/maps/search/3021+Knorr+St,+Philadelphia,+PA+19149",
  },

  // ── Business Hours ───────────────────────────────────────
  hours: {
    weekdays: "Mon – Fri: 8:00 AM – 5:00 PM",
    saturday: "Sat: Closed",
    sunday: "Sun: Closed",
  },

  // ── Before & After ───────────────────────────────────────
  beforeAfter: [
    {
      label: "Backyard Patio Transformation",
      location: "Philadelphia, PA",
      before: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=900&q=80",
      after:  "/images/luxury-patio-fire-pit.png",
    },
    {
      label: "Front Yard Renovation",
      location: "Northeast Philadelphia, PA",
      before: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80",
      after:  "/images/landscaped-yard.png",
    },
    {
      label: "Retaining Wall Install",
      location: "Bensalem, PA",
      before: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
      after:  "/images/retaining-wall-steps.png",
    },
  ],

  // ── Feature Toggles ──────────────────────────────────────
  features: {
    showProcess: true,
    showGallery: true,
    showTestimonials: true,
    showServiceAreas: true,
    showQuoteForm: true,
    showBeforeAfter: true,
  },
} as const;
