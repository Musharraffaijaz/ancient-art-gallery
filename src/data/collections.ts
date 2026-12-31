export interface CollectionCategory {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  shortDescription: string;
  editorialIntro: string[];
  heritageContext: string;
  coverImage: string;
  coverAlt: string;
  cataloguePdf?: string;
  relatedJournalSlugs: string[];
  featured: boolean;
}

export const collections: CollectionCategory[] = [
  {
    slug: "sculptural-objects",
    title: "Sculptural Objects",
    shortTitle: "Sculptural Objects",
    eyebrow: "Collection 01 · Form & Stone",
    shortDescription:
      "Heritage-inspired sculptural forms celebrating volume, balance and carved surface character.",
    editorialIntro: [
      "Inspired by South India’s monumental stone traditions, this collection presents sculptural forms conceived as quiet focal points for interiors, galleries and architectural spaces.",
      "Rather than replicating historical monuments, each curated selection invites attention to silhouette, proportion and how natural light moves across carved and cast surfaces.",
    ],
    heritageContext:
      "Informed by the architectural proportions of Mahabalipuram and broader Indian sculptural traditions. Specific materials and provenance classifications are detailed per piece when verified.",
    coverImage: "/images/collections/sculptural-objects.webp",
    coverAlt:
      "Carved granite sculptural form and architectural vessel positioned on a limestone plinth in gallery lighting",
    cataloguePdf: "",
    relatedJournalSlugs: [
      "mahabalipuram-and-the-evolution-of-indian-sculpture",
      "the-art-of-stone-carving-in-south-india",
    ],
    featured: true,
  },
  {
    slug: "heritage-decorative-arts",
    title: "Heritage & Decorative Arts",
    shortTitle: "Heritage & Decorative Arts",
    eyebrow: "Collection 02 · Architectural Accents",
    shortDescription:
      "Decorative objects and interior focal pieces rooted in India’s architectural and courtly vocabulary.",
    editorialIntro: [
      "Drawn from motifs found across historic Indian residences, archways, pillars and ceremonial vessels, our Heritage & Decorative Arts collection bridges classic ornamental language with contemporary interiors.",
      "Designed to converse effortlessly with natural stone, timber and limewashed architecture across international residential and hospitality settings.",
    ],
    heritageContext:
      "Contemporary decorative works and heritage-inspired reproductions presented with transparent classification.",
    coverImage: "/images/collections/heritage-decorative-arts.webp",
    coverAlt:
      "Curated composition of heritage-inspired carved sandstone fragment, bronze lamp and decorative vessels",
    cataloguePdf: "",
    relatedJournalSlugs: [
      "relationship-between-indian-temple-architecture-and-decorative-art",
      "the-shore-temple-pallava-architectural-excellence",
    ],
    featured: true,
  },
  {
    slug: "indian-craft-artistry",
    title: "Indian Craft & Artistry",
    shortTitle: "Indian Craft & Artistry",
    eyebrow: "Collection 03 · Regional Traditions",
    shortDescription:
      "Expressive works reflecting the breadth, patience and visual diversity of Indian craft disciplines.",
    editorialIntro: [
      "India’s regional artistic expressions span carved wood, chased metalwork, ceramic surfaces and painted narrative forms—each shaped by distinct local aesthetics and tactile sensibilities.",
      "This collection gathers craft-led decorative pieces chosen for their compositional clarity, discipline of detail and resonance within contemporary design curation.",
    ],
    heritageContext:
      "Specific craft techniques, workshop lineages and regional attributions are published only when verified for individual works.",
    coverImage: "/images/collections/indian-craft-artistry.webp",
    coverAlt:
      "Editorial arrangement of traditional Indian carved timber detail, metalwork vessel and decorative craft object",
    cataloguePdf: "",
    relatedJournalSlugs: [
      "traditional-indian-craftsmanship-techniques-materials-traditions",
      "the-cultural-heritage-of-tamil-nadu",
    ],
    featured: true,
  },
  {
    slug: "kashmiri-heritage",
    title: "Kashmiri Heritage",
    shortTitle: "Kashmiri Heritage",
    eyebrow: "Collection 04 · Northern Refinement",
    shortDescription:
      "Ornamental objects and decorative pieces inspired by Kashmir’s storied artistic vocabulary.",
    editorialIntro: [
      "Known across centuries for intricate floral ornament, refined surface painting and carved timber work, Kashmiri decorative traditions carry an unmistakable warmth and delicacy.",
      "This collection introduces curated decorative boxes, architectural accents and heirloom-inspired vessels suited to intimate study tables, collector cabinets and boutique interiors.",
    ],
    heritageContext:
      "Presented as heritage-inspired decorative works; exact materials and craft attributions are confirmed per piece upon enquiry.",
    coverImage: "/images/collections/kashmiri-heritage.webp",
    coverAlt:
      "Kashmiri-inspired finely ornamented decorative box and carved wooden object in soft gallery shadow",
    cataloguePdf: "",
    relatedJournalSlugs: [
      "traditional-indian-craftsmanship-techniques-materials-traditions",
      "relationship-between-indian-temple-architecture-and-decorative-art",
    ],
    featured: true,
  },
  {
    slug: "jewellery-collectibles",
    title: "Jewellery & Collectibles",
    shortTitle: "Jewellery & Collectibles",
    eyebrow: "Collection 05 · Personal & Cabinet Works",
    shortDescription:
      "Adornments and cabinet-scale collectible objects shaped by intricate form and tactile detail.",
    editorialIntro: [
      "Celebrating the intimate scale of Indian ornamentation, this collection brings together wearable heritage-inspired pieces and small-format collectible objects.",
      "Selected for boutiques, private collectors and curated concept spaces seeking intimate expressions of sculptural detail and historic aesthetic sensibility.",
    ],
    heritageContext:
      "Individual composition, metal details and dimensions are verified directly by Ancient Art Gallery for each selected piece.",
    coverImage: "/images/collections/jewellery-collectibles.webp",
    coverAlt:
      "Heritage-inspired ornamental jewellery pieces and handcrafted metal box displayed on natural slate",
    cataloguePdf: "",
    relatedJournalSlugs: [
      "the-cultural-heritage-of-tamil-nadu",
      "traditional-indian-craftsmanship-techniques-materials-traditions",
    ],
    featured: true,
  },
  {
    slug: "souvenirs-keepsakes",
    title: "Souvenirs & Keepsakes",
    shortTitle: "Souvenirs & Keepsakes",
    eyebrow: "Collection 06 · Thoughtful Objects",
    shortDescription:
      "Considered miniature works and cultural keepsakes designed for galleries, museums and hospitality gifting.",
    editorialIntro: [
      "Even at compact scale, a decorative object can carry poise, cultural memory and tactile presence.",
      "Our Souvenirs & Keepsakes collection offers refined small-scale pieces suitable for museum shops, luxury hospitality amenities and curated cultural gifting.",
    ],
    heritageContext:
      "Editable category tailored for bespoke trade enquiries and hospitality or cultural retail curation.",
    coverImage: "/images/collections/souvenirs-keepsakes.webp",
    coverAlt:
      "Curated miniature carved stone and bronze keepsakes presented in a linen-lined archival tray",
    cataloguePdf: "",
    relatedJournalSlugs: [
      "mahabalipuram-ancient-shoreline-of-indian-art-and-architecture",
      "the-five-rathas-of-mahabalipuram-architectural-significance",
    ],
    featured: true,
  },
];

export function getCollectionBySlug(slug: string): CollectionCategory | undefined {
  return collections.find((c) => c.slug === slug);
}
