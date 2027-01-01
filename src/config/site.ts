export interface HeroSlideConfig {
  id: string;
  eyebrow: string;
  headline: string;
  supportingText: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  video?: string;
  videoWebm?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface TradeAudienceCategory {
  title: string;
  description: string;
}

export const siteConfig = {
  brandName: "Ancient Art Gallery",
  legalEntity: "Baba Enterprises",
  tagline: "Indian Heritage Art, Sculpture & Curated Decorative Objects",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",

  address: {
    street: "Othavadai Street",
    town: "Mahabalipuram",
    state: "Tamil Nadu",
    country: "India",
    formatted: "Othavadai Street, Mahabalipuram, Tamil Nadu, India",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Othavadai+Street,+Mahabalipuram,+Tamil+Nadu,+India",
  },

  // Configurable contact details — leave empty until verified and supplied by Baba Enterprises.
  // Components automatically display appropriate enquiry guidance when unconfigured.
  contact: {
    email: process.env.NEXT_PUBLIC_GALLERY_EMAIL || "",
    phone: process.env.NEXT_PUBLIC_GALLERY_PHONE || "",
    whatsapp: process.env.NEXT_PUBLIC_GALLERY_WHATSAPP || "",
  },

  // Configurable social media links — only rendered when populated.
  social: {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    pinterest: process.env.NEXT_PUBLIC_SOCIAL_PINTEREST || "",
  },

  // Configurable PDF catalogue paths.
  // When empty string, the UI presents a "Request Our Catalogue" enquiry journey instead of a broken link.
  // Set to e.g. "/catalogues/ancient-art-gallery-catalogue.pdf" once the real PDF is placed in /public/catalogues/.
  catalogue: {
    mainPdfUrl: process.env.NEXT_PUBLIC_MAIN_CATALOGUE_PDF || "",
    mainTitle: "Ancient Art Gallery — General Collection Catalogue",
    lastUpdatedNote: "Configurable PDF edition — awaiting final gallery release.",
  },

  // Optional custom form endpoint; defaults to Netlify Forms handler at /__forms.html
  forms: {
    endpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/__forms.html",
  },

  // Optional logo mark path; falls back cleanly to typographic gallery emblem
  assets: {
    logoMark: "",
  },

  // Legally supplied ambient background music configuration.
  // Place licensed audio at public/audio/eid-aaye-faheem-abdullah.mp3 or set NEXT_PUBLIC_BACKGROUND_AUDIO_SRC.
  audio: {
    src:
      process.env.NEXT_PUBLIC_BACKGROUND_AUDIO_SRC ||
      "/audio/eid-aaye-faheem-abdullah.mp3",
    title: "Eid Aaye Rache Rache Eidgah Wechwoo Eidgah Wachvoo",
    artist: "Faheem Abdullah",
    defaultVolume: 0.12,
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: "Our Story", href: "/our-story" },
    { label: "Heritage & Craft", href: "/heritage-craft" },
    { label: "Journal", href: "/journal" },
    { label: "Trade", href: "/trade" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  primaryCta: {
    label: "Catalogue",
    href: "/catalogue",
  },

  heroSlides: [
    {
      id: "heritage-of-india",
      eyebrow: "Mahabalipuram · India",
      headline: "A Legacy Carved in Time",
      supportingText:
        "Discover the enduring beauty of Indian art, heritage and craftsmanship.",
      ctaLabel: "Explore Our Collections",
      ctaHref: "/collections",
      image: "/images/hero/slide-1-poster.webp",
      imageAlt:
        "Aerial and architectural film showcasing Mahabalipuram monuments along the Bay of Bengal",
      video: "/videos/hero-heritage.mp4",
    },
    {
      id: "art-of-craftsmanship",
      eyebrow: "Form & Material",
      headline: "Where Art Meets Craft",
      supportingText:
        "A curated world of artistic objects inspired by India’s extraordinary creative traditions.",
      ctaLabel: "Discover Our World",
      ctaHref: "/heritage-craft",
      image: "/images/hero/slide-2-craftsmanship-2.png",
      imageAlt:
        "Close-up study of carved Indian stone lotus ornamentation alongside patinated bronze detail",
    },
    {
      id: "timeless-objects",
      eyebrow: "Curated Works",
      headline: "Objects With a Story to Tell",
      supportingText:
        "Explore distinctive pieces shaped by artistry, culture and design.",
      ctaLabel: "View Collections",
      ctaHref: "/collections",
      image: "/images/hero/slide-3-objects.webp",
      imageAlt:
        "Curated carved stone and bronze sculptural vessels presented on travertine plinths in a warm ivory gallery interior",
    },
    {
      id: "heritage-house",
      eyebrow: "Baba Enterprises",
      headline: "Rooted in Indian Heritage",
      supportingText:
        "From Mahabalipuram, India, to spaces and collectors around the world.",
      ctaLabel: "About the Gallery",
      ctaHref: "/our-story",
      image: "/images/hero/slide-4-mahabalipuram.webp",
      imageAlt:
        "Weathered coastal granite rock-cut monuments overlooking the Bay of Bengal at Mahabalipuram",
    },
  ] satisfies HeroSlideConfig[],

  brandIntroduction: {
    eyebrow: "The Gallery",
    headline: "An Enduring Expression of Indian Artistry.",
    paragraphs: [
      "India’s artistic heritage is a story told through stone, sculpture, architecture and craftsmanship. Across centuries, its creative traditions have shaped objects and spaces of extraordinary character.",
      "Based in Mahabalipuram, Ancient Art Gallery brings together a world inspired by this rich artistic legacy. We present curated collections of sculptural and decorative objects that celebrate the beauty, imagination and enduring appeal of Indian art.",
    ],
    ctaLabel: "Discover Our Story",
    ctaHref: "/our-story",
    image: "/images/editorial/brand-gallery-space.webp",
    imageAlt:
      "Warm limewash gallery interior displaying heritage-inspired stone relief and sculptural objects",
  },

  heritageInspiration: {
    eyebrow: "Cultural Context",
    headline: "Inspired by a Civilisation of Extraordinary Artistry.",
    paragraphs: [
      "Along the granite shores of Mahabalipuram, centuries of monumental stone carving and temple architecture bear witness to a profound visual language—where proportion, surface relief and quiet stillness elevate raw stone into living form.",
      "This architectural sensibility continues to inform Indian decorative arts across regions, connecting monumental stone traditions with objects composed for contemporary galleries, residences and architectural interiors.",
    ],
    ctaLabel: "Explore Our Heritage Journal",
    ctaHref: "/journal",
    primaryImage: "/images/editorial/mahabalipuram-shore.webp",
    primaryImageAlt:
      "Coastal granite temple architecture weathered by sea winds in Mahabalipuram, Tamil Nadu",
    secondaryImage: "/images/editorial/stone-carving-detail.webp",
    secondaryImageAlt:
      "Detailed stone chisel work and carved lotus motif in warm studio shadow",
  },

  philosophy: {
    eyebrow: "Our Ethos",
    headline: "Heritage Is Not Just Preserved. It Is Experienced.",
    pillars: [
      {
        index: "01",
        title: "Artistry",
        description:
          "Celebrating the discipline, visual balance and imaginative rigour expressed through every sculptural and decorative form.",
      },
      {
        index: "02",
        title: "Heritage",
        description:
          "Recognising and respecting the diverse cultural, architectural and regional traditions that continue to shape Indian art.",
      },
      {
        index: "03",
        title: "Curation",
        description:
          "Presenting distinctive objects with restraint, contextual clarity and careful attention to material presence.",
      },
      {
        index: "04",
        title: "Connection",
        description:
          "Building enduring, personal relationships between India’s artistic traditions and international collectors, designers and spaces.",
      },
    ] satisfies PhilosophyPillar[],
  },

  tradeSection: {
    eyebrow: "International Trade & Collaboration",
    headline: "Building Connections Through Art and Heritage.",
    supportingCopy:
      "We welcome enquiries from galleries, interior designers, retailers, hospitality businesses, collectors and organisations interested in exploring Indian art and heritage-inspired collections.",
    ctaLabel: "Enquire About Trade Partnerships",
    ctaHref: "/trade",
    image: "/images/editorial/trade-hospitality-interior.webp",
    imageAlt:
      "Contemporary hospitality and collector interior showcasing Indian heritage-inspired sculptural art",
    audiences: [
      {
        title: "Art Galleries & Collectors",
        description:
          "Curated display objects and heritage-inspired sculptural pieces selected for private collections and gallery programmes.",
      },
      {
        title: "Interior Designers & Architects",
        description:
          "Distinctive decorative objects and architectural accents integrated into residential, cultural and spatial projects.",
      },
      {
        title: "Luxury Home & Lifestyle Retailers",
        description:
          "Cohesive seasonal selections of decorative arts, craft pieces and collectible keepsakes for discerning retail environments.",
      },
      {
        title: "Hospitality & Boutique Hotels",
        description:
          "Atmosphere-defining art objects and cultural accents conceived for lobbies, suites and curated guest spaces.",
      },
      {
        title: "Importers & Distributors",
        description:
          "Structured trade dialogue around catalogue curation, category selection and direct business communication.",
      },
      {
        title: "Institutional & Cultural Collaborations",
        description:
          "Thoughtful dialogue with cultural spaces, design showcases and heritage-minded organisations worldwide.",
      },
    ] satisfies TradeAudienceCategory[],
  },

  finalCta: {
    eyebrow: "Private & Trade Enquiries",
    headline: "Discover a World of Indian Artistry.",
    supportingText:
      "Explore our collections, request our catalogue or connect with us to discuss an enquiry.",
  },
} as const;
