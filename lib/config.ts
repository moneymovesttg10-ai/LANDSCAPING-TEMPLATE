// ============================================================
// MASTER BUSINESS CONFIGURATION
// To reuse this template for another business, edit ONLY this file.
// ============================================================

export const BUSINESS_CONFIG = {
  businessName: "Ali's Landscaping LLC",
  tagline: "Licensed & Insured Lawn Care Service.",
  description:
    "Woman-owned and operated lawn care and landscaping company serving the Philadelphia area. Professional, reliable service for jobs big or small — open 24 hours.",
  phone: "(215) 490-9561",
  email: "astevenson@alislandscaping.com",
  address: "Philadelphia, PA",
  license: "Licensed & Insured",

  // ── Colors ───────────────────────────────────────────────
  colors: {
    accent: "#10b981",
    accentDark: "#059669",
    accentLight: "#d1fae5",
  },

  // ── Hero ─────────────────────────────────────────────────
  hero: {
    headline: "Philadelphia's Trusted Choice for Professional Lawn Care & Landscaping",
    subheadline:
      "Woman-owned and operated by Ali Marie Stevenson. Reliable, professional service for every property — from routine mowing to full landscape design.",
    primaryCTA: "Get Your Free Estimate",
    secondaryCTA: "View Project Showcase",
    badge: "★★★★★  5.0 Stars · 21 Verified Reviews",
    trustIndicators: ["Licensed & Insured", "Woman-Owned & Operated", "Open 24 Hours"],
    backgroundImage: "/images/landscaped-yard.png",
  },

  // ── Trust Bar ────────────────────────────────────────────
  trustMetrics: [
    { label: "Google Business Rating", value: "5.0 ★" },
    { label: "Verified Reviews", value: "21" },
    { label: "Availability", value: "Open 24 Hours" },
    { label: "Business Structure", value: "Woman-Owned" },
  ],

  // ── Navbar ───────────────────────────────────────────────
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#gallery" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Service Areas", href: "#areas" },
    { label: "Contact", href: "#contact" },
  ],
  navBadge: "Woman-Owned & Operated · Licensed & Insured",

  // ── Services ─────────────────────────────────────────────
  services: [
    {
      icon: "Leaf",
      title: "Mow / Edge / Blow",
      description:
        "Expert mowing, edging, and blow-off on every visit. We also handle leaf removal and hedge trimming to keep your property looking sharp year-round.",
      benefits: ["Precision mowing & edging", "Full blow-off cleanup", "Leaf removal available"],
    },
    {
      icon: "Layers",
      title: "Aeration / Seeding / Fertilization",
      description:
        "Core aeration, overseeding, and fertilization programs tailored to your lawn. Healthier grass, thicker coverage, and lasting results season after season.",
      benefits: ["Core aeration & overseeding", "Custom fertilization plans", "Healthier, thicker lawn"],
    },
    {
      icon: "Hammer",
      title: "Landscape Design & Hardscaping",
      description:
        "Mulch, pavers, gravel, and custom landscape design to transform your outdoor space. We also offer junk removal for a clean, finished result.",
      benefits: ["Mulch, pavers & gravel", "Custom landscape design", "Junk removal available"],
    },
  ],

  // ── Why Choose Us ────────────────────────────────────────
  whyUs: [
    {
      icon: "ShieldCheck",
      title: "Licensed & Insured",
      description: "Fully licensed and insured. Your property is always protected on every job.",
    },
    {
      icon: "Users",
      title: "Woman-Owned & Operated",
      description: "Personal service and accountability on every job. We treat every property like our own.",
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
      description: "We know Philadelphia-area lawns, soil, and seasons — and we plan every job around them.",
    },
    {
      icon: "ThumbsUp",
      title: "Satisfaction Guarantee",
      description: "If you're not happy, we come back and make it right. No questions asked.",
    },
  ],

  // ── Gallery ──────────────────────────────────────────────
  gallery: [
    {
      image: "/images/landscaped-yard.png",
      title: "Premium Yard Transformation",
      category: "Landscaping",
      objectPosition: "center",
    },
    {
      image: "/images/luxury-patio-fire-pit.png",
      title: "Luxury Outdoor Living Space",
      category: "Hardscaping",
      objectPosition: "center",
    },
    {
      image: "/images/retaining-wall-steps.png",
      title: "Custom Structural Wall",
      category: "Masonry",
      objectPosition: "center",
    },
    {
      image: "/images/garden-bed-design.png",
      title: "Garden Bed Design",
      category: "Landscaping",
      objectPosition: "center",
    },
    {
      image: "/images/front-yard-refresh.png",
      title: "Front Yard Refresh",
      category: "Lawn Care",
      objectPosition: "center",
    },
    {
      image: "/images/backyard-entertaining.png",
      title: "Backyard Entertaining",
      category: "Hardscaping",
      objectPosition: "center",
    },
    {
      image: "/images/landscaped-yard.png",
      title: "Precision Lawn Care Cut",
      category: "Lawn Care",
      objectPosition: "top",
    },
    {
      image: "/images/retaining-wall-steps.png",
      title: "Stone Steps Installation",
      category: "Masonry",
      objectPosition: "bottom",
    },
    {
      image: "/images/luxury-patio-fire-pit.png",
      title: "Fire Pit & Patio Install",
      category: "Hardscaping",
      objectPosition: "top",
    },
    {
      image: "/images/garden-bed-design.png",
      title: "Spring Planting & Mulch",
      category: "Landscaping",
      objectPosition: "center",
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
      name: "Thomas Benson",
      location: "Philadelphia, PA",
      text: "Ali landscaping did a great job cutting my grass. I highly appreciate their professionalism and expertise. I wish I knew about them a while ago; I believe I found my landscapers.",
      rating: 5,
      verified: true,
    },
    {
      name: "Ahmad Hamza",
      location: "Philadelphia, PA",
      text: "Dealing with other local companies has been a headache but Ali landscaping has been taking care of my properties for 2 years now and can handle jobs big or small. His team is super professional and reliable service whenever you call!",
      rating: 5,
      verified: true,
    },
    {
      name: "Muhtada Galas",
      location: "Philadelphia, PA",
      text: "Very professional and definitely exceeded my expectations. The young man was very knowledgeable and honest. I highly recommend their services!",
      rating: 5,
      verified: true,
    },
    {
      name: "Tammy Keitt",
      location: "Philadelphia, PA",
      text: "I recently hired Ali Landscaping to cut my front and back lawn, and I couldn't be happier with the results. My lawn cut was so nice and neat. I am truly pleased with the services that Ali Landscaping provided. I highly recommend Ali Landscaping to anyone looking for reliable, high-quality work.",
      rating: 5,
      verified: true,
    },
    {
      name: "RonBo",
      location: "Philadelphia, PA",
      text: "I needed a one-time cut and Ali Landscaping was the only one who wanted to do it. Came out when promised and did a great job on an overgrown lawn. Made payment very easy with PayPal or Venmo. Would use again.",
      rating: 5,
      verified: true,
    },
    {
      name: "Abdelrahman Ali",
      location: "Philadelphia, PA",
      text: "Absolutely excited with the results! The team transformed our outdoor space into a stunning oasis. Their attention to detail and professionalism were exceptional. From the initial consultation to the final touches, everything was handled with care. Highly recommend them for any landscaping project in the Philadelphia area!",
      rating: 5,
      verified: true,
    },
    {
      name: "Theresa Alia",
      location: "Philadelphia, PA",
      text: "We are extremely happy with this company. The guys are great and very dependable, well-mannered, and professional. We had other companies that only showed up when they felt like it or not at all. Happy to find these guys.",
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
      "We're open 24 hours and offer flexible lawn maintenance plans. We'll work with your schedule to find the best fit for your property.",
    "When should I aerate and overseed?":
      "The best time for aeration and overseeding in our area is September. This timing aligns perfectly with local cool-season grasses for optimal results.",
    "How is pricing determined?":
      "Our pricing is always upfront, transparent, and based on the scope of your property. No hidden fees — what we quote is exactly what you pay.",
    "Do you offer free estimates?":
      "Yes! We provide completely free, no-obligation estimates for all services. Just fill out the form or give us a call at (215) 490-9561.",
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
      "Mow / Edge / Blow",
      "Aeration / Seeding / Fertilization",
      "Mulch / Pavers / Gravel",
      "Leaf Removal & Hedge Trimming",
      "Landscape Design",
      "Junk Removal",
      "Other",
    ],
    submitLabel: "Send My Request",
  },

  // ── Social Links ─────────────────────────────────────────
  socialLinks: {
    facebook: "#",
    instagram: "#",
    google: "https://www.google.com/maps/search/Ali%27s+Landscaping+LLC+Philadelphia",
  },

  // ── Business Hours ───────────────────────────────────────
  hours: {
    weekdays: "Open 24 Hours",
    saturday: "7 Days a Week",
    sunday: "Always Available",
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
    showGallery: true,
    showTestimonials: true,
    showServiceAreas: true,
    showQuoteForm: true,
    showBeforeAfter: true,
  },
} as const;
