export type ObjectClassification =
  | "Contemporary Decorative Object"
  | "Heritage-Inspired Sculptural Piece"
  | "Heritage-Inspired Reproduction"
  | "Traditional Decorative Craft";

export interface ObjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ObjectSpecifications {
  material?: string;
  dimensions?: string;
  finish?: string;
  origin?: string;
  edition?: string;
}

export interface GalleryObject {
  slug: string;
  referenceCode: string;
  title: string;
  collectionSlug: string;
  collectionTitle: string;
  classification: ObjectClassification;
  shortDescription: string;
  editorialDescription: string[];
  heritageContext: string;
  provenanceStatement: string;
  mainImage: string;
  mainImageAlt: string;
  galleryImages: ObjectImage[];
  /**
   * Supply material, dimensions, finish and origin ONLY when verified by Baba Enterprises.
   * Leave undefined until confirmed; the UI renders verified fields dynamically and displays
   * an honest enquiry note when specifications await confirmation.
   */
  specifications: ObjectSpecifications;
  isRepresentativePlaceholder: boolean;
  featuredOnHome: boolean;
  relatedSlugs: string[];
}

export const galleryObjects: GalleryObject[] = [
  {
    slug: "lotus-relief-architectural-stele",
    referenceCode: "AAG-SC-01",
    title: "Lotus Relief Architectural Stele",
    collectionSlug: "sculptural-objects",
    collectionTitle: "Sculptural Objects",
    classification: "Heritage-Inspired Sculptural Piece",
    shortDescription:
      "A vertical architectural study balancing geometric restraint with traditional carved botanical relief.",
    editorialDescription: [
      "Representative gallery study illustrating how classical South Indian floral motifs translate into serene, upright architectural sculpture for contemporary residential and hospitality interiors.",
      "Positioned on a monolithic plinth or set against warm limewash plaster, the piece invites slow observation of chisel-worked shadow and stone silhouette.",
    ],
    heritageContext:
      "Inspired by the ornamental lotus bands and pilaster proportions characteristic of classical Tamil Nadu stone architecture.",
    provenanceStatement:
      "Presented as a contemporary heritage-inspired sculptural object; not an antiquity or archaeological fragment.",
    mainImage: "/images/objects/stele-main.webp",
    mainImageAlt:
      "Upright carved stone architectural stele featuring subtle lotus relief on a gallery pedestal",
    galleryImages: [
      {
        src: "/images/objects/stele-main.webp",
        alt: "Full gallery view of the Lotus Relief Architectural Stele on travertine plinth",
        caption: "Gallery elevation in natural diffused light",
      },
      {
        src: "/images/objects/stele-detail.webp",
        alt: "Close-up detail of carved stone surface texture and recessed botanical ornament",
        caption: "Surface relief and carved shadow study",
      },
      {
        src: "/images/editorial/brand-gallery-space.webp",
        alt: "Sculptural work integrated within an understated architectural interior",
        caption: "Spatial placement reference",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: true,
    relatedSlugs: ["monolithic-fluted-vessel", "temple-arch-decorative-panel"],
  },
  {
    slug: "monolithic-fluted-vessel",
    referenceCode: "AAG-SC-02",
    title: "Monolithic Fluted Study Vessel",
    collectionSlug: "sculptural-objects",
    collectionTitle: "Sculptural Objects",
    classification: "Contemporary Decorative Object",
    shortDescription:
      "Turned and hand-finished stone form defined by quiet radial fluting and architectural mass.",
    editorialDescription: [
      "Conceived as a still sculptural anchor for console tables, gallery niches and serene reception spaces, this vessel study emphasises tactile proportion over ornament.",
      "Its understated geometry echoes classical temple base mouldings reduced to pure contemporary silhouette.",
    ],
    heritageContext:
      "Draws upon the rhythmic stone mouldings and circular plinth forms observed across historic South Indian stone masonry.",
    provenanceStatement:
      "Contemporary decorative object; material type, dimensions and availability confirmed upon gallery enquiry.",
    mainImage: "/images/objects/fluted-vessel-main.webp",
    mainImageAlt:
      "Minimalist carved stone fluted sculptural vessel photographed against sandstone and shadow",
    galleryImages: [
      {
        src: "/images/objects/fluted-vessel-main.webp",
        alt: "Primary profile of the Monolithic Fluted Study Vessel",
        caption: "Profile view highlighting radial fluting",
      },
      {
        src: "/images/objects/fluted-vessel-detail.webp",
        alt: "Macro detail of hand-finished dark stone rim and grain",
        caption: "Rim and stone grain detail",
      },
      {
        src: "/images/collections/sculptural-objects.webp",
        alt: "Sculptural grouping in gallery setting",
        caption: "Collector plinth presentation",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: true,
    relatedSlugs: ["lotus-relief-architectural-stele", "ceremonial-bronze-oil-vessel"],
  },
  {
    slug: "temple-arch-decorative-panel",
    referenceCode: "AAG-HD-01",
    title: "Torana Arch Relief Study",
    collectionSlug: "heritage-decorative-arts",
    collectionTitle: "Heritage & Decorative Arts",
    classification: "Heritage-Inspired Reproduction",
    shortDescription:
      "Architectural wall-study evoking historic Indian gateway arches in warm carved stone.",
    editorialDescription: [
      "Designed as an interior focal study for dining rooms, libraries and hospitality suites, this arched composition recalls the rhythmic framing of traditional Indian toranas.",
      "Warm tonal variation across the carved planes creates gentle depth under evening architectural lighting.",
    ],
    heritageContext:
      "Informed by ceremonial gateway silhouettes and foliate scrolling seen across historic Indian domestic and temple architecture.",
    provenanceStatement:
      "Heritage-inspired contemporary decorative work; specifications verified individually with Baba Enterprises.",
    mainImage: "/images/objects/arch-panel-main.webp",
    mainImageAlt:
      "Carved sandstone-toned arched decorative panel inspired by Indian torana architecture",
    galleryImages: [
      {
        src: "/images/objects/arch-panel-main.webp",
        alt: "Front study of the Torana Arch Relief Study in warm architectural lighting",
        caption: "Front elevation study",
      },
      {
        src: "/images/objects/arch-panel-detail.webp",
        alt: "Close-up of foliate arch scrolling and stone carving detail",
        caption: "Carved arch scroll detail",
      },
      {
        src: "/images/collections/heritage-decorative-arts.webp",
        alt: "Decorative arts vignette with arch motif and vessels",
        caption: "Curated interior vignette",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: true,
    relatedSlugs: ["ceremonial-bronze-oil-vessel", "lotus-relief-architectural-stele"],
  },
  {
    slug: "ceremonial-bronze-oil-vessel",
    referenceCode: "AAG-HD-02",
    title: "Patinated Bronze Lamp Vessel",
    collectionSlug: "heritage-decorative-arts",
    collectionTitle: "Heritage & Decorative Arts",
    classification: "Traditional Decorative Craft",
    shortDescription:
      "Muted bronze decorative vessel inspired by timeless South Indian ceremonial illumination forms.",
    editorialDescription: [
      "Rooted in the balanced tiered proportions of historic Indian domestic lamps, this vessel serves equally well as a standalone sculptural object or subtle ambient focal piece.",
      "Its subdued, non-reflective bronze tone pairs harmoniously with limestone, dark oak and raw linen.",
    ],
    heritageContext:
      "Draws inspiration from traditional South Indian metal lamp silhouettes crafted across generations of domestic artistry.",
    provenanceStatement:
      "Traditional decorative craft representation; alloy composition and dimensions supplied once verified per edition.",
    mainImage: "/images/objects/bronze-lamp-main.webp",
    mainImageAlt:
      "Muted dark patinated bronze tiered decorative lamp vessel on warm stone surface",
    galleryImages: [
      {
        src: "/images/objects/bronze-lamp-main.webp",
        alt: "Full gallery composition of Patinated Bronze Lamp Vessel",
        caption: "Full tiered silhouette",
      },
      {
        src: "/images/objects/bronze-lamp-detail.webp",
        alt: "Macro detail of dark muted bronze surface patina and turned rings",
        caption: "Patinated surface detail",
      },
      {
        src: "/images/editorial/trade-hospitality-interior.webp",
        alt: "Heritage decorative objects styled in hospitality interior",
        caption: "Architectural hospitality styling",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: true,
    relatedSlugs: ["temple-arch-decorative-panel", "chased-metal-heirloom-urn"],
  },
  {
    slug: "carved-timber-architectural-bracket",
    referenceCode: "AAG-IC-01",
    title: "Carved Timber Console Bracket",
    collectionSlug: "indian-craft-artistry",
    collectionTitle: "Indian Craft & Artistry",
    classification: "Traditional Decorative Craft",
    shortDescription:
      "Sculptural carved wood bracket echoing the quiet poise of traditional Indian courtyard architecture.",
    editorialDescription: [
      "Historically supporting overhanging eaves and interior colonnades, carved architectural brackets possess extraordinary sculptural presence when isolated as collectible wall objects.",
      "This representative study showcases rhythmic volutes and disciplined timber relief suitable for contemporary residential curation.",
    ],
    heritageContext:
      "Reflective of traditional South and Western Indian architectural woodwork vocabularies.",
    provenanceStatement:
      "Contemporary or traditional craft work; timber species and dimensions confirmed upon enquiry.",
    mainImage: "/images/objects/timber-bracket-main.webp",
    mainImageAlt:
      "Hand-carved dark seasoned timber architectural bracket mounted in soft museum lighting",
    galleryImages: [
      {
        src: "/images/objects/timber-bracket-main.webp",
        alt: "Three-quarter view of Carved Timber Console Bracket",
        caption: "Three-quarter sculptural view",
      },
      {
        src: "/images/collections/indian-craft-artistry.webp",
        alt: "Craft composition featuring carved wood and chased metalwork",
        caption: "Material pairing study",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: false,
    relatedSlugs: ["chased-metal-heirloom-urn", "kashmiri-floral-casket"],
  },
  {
    slug: "chased-metal-heirloom-urn",
    referenceCode: "AAG-IC-02",
    title: "Chased Brass & Bronze Bowl",
    collectionSlug: "indian-craft-artistry",
    collectionTitle: "Indian Craft & Artistry",
    classification: "Traditional Decorative Craft",
    shortDescription:
      "Low-profile ceremonial bowl study distinguished by finely rhythmic chased surface banding.",
    editorialDescription: [
      "Subtle geometric banding along the shoulder catches ambient light without excessive lustre, making this form a refined centrepiece for stone tables and curated shelving.",
      "Exemplifies the calm confidence of India’s enduring metalcraft traditions.",
    ],
    heritageContext:
      "Inspired by regional Indian metal vessel forms and restrained incised ornament.",
    provenanceStatement:
      "Contemporary craft piece; exact dimensions and alloy notes provided directly upon specification.",
    mainImage: "/images/objects/chased-vessel-main.webp",
    mainImageAlt:
      "Wide chased muted bronze decorative bowl on ivory plaster plinth",
    galleryImages: [
      {
        src: "/images/objects/chased-vessel-main.webp",
        alt: "Studio view of Chased Brass & Bronze Bowl",
        caption: "Studio elevation",
      },
      {
        src: "/images/collections/indian-craft-artistry.webp",
        alt: "Indian craft arrangement",
        caption: "Collection context",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: false,
    relatedSlugs: ["carved-timber-architectural-bracket", "ceremonial-bronze-oil-vessel"],
  },
  {
    slug: "kashmiri-floral-casket",
    referenceCode: "AAG-KH-01",
    title: "Naqashi Botanical Keepsake Box",
    collectionSlug: "kashmiri-heritage",
    collectionTitle: "Kashmiri Heritage",
    classification: "Traditional Decorative Craft",
    shortDescription:
      "Intricately hand-painted ornamental box inspired by historic Kashmiri floral compositions.",
    editorialDescription: [
      "Reflecting the lyrical botanical sensibility of northern Indian decorative arts, this keepsake vessel pairs restrained muted mineral pigments with quiet lacquer depth.",
      "Conceived for intimate collector studies, dressing tables and curated luxury gifting.",
    ],
    heritageContext:
      "Informed by the historic visual lexicon of Kashmiri decorative arts and floral arabesque ornament.",
    provenanceStatement:
      "Heritage-inspired craft piece; exact craft origin, medium and dimensions verified upon gallery enquiry.",
    mainImage: "/images/objects/kashmiri-box-main.webp",
    mainImageAlt:
      "Finely hand-painted Kashmiri-inspired floral decorative keepsake box on warm linen and limestone",
    galleryImages: [
      {
        src: "/images/objects/kashmiri-box-main.webp",
        alt: "Primary gallery photograph of Naqashi Botanical Keepsake Box",
        caption: "Lid ornament and proportion",
      },
      {
        src: "/images/collections/kashmiri-heritage.webp",
        alt: "Kashmiri heritage decorative ensemble",
        caption: "Collection styling",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: true,
    relatedSlugs: ["carved-walnut-study-tray", "heritage-filigree-casket"],
  },
  {
    slug: "carved-walnut-study-tray",
    referenceCode: "AAG-KH-02",
    title: "Carved Botanical Timber Tray",
    collectionSlug: "kashmiri-heritage",
    collectionTitle: "Kashmiri Heritage",
    classification: "Traditional Decorative Craft",
    shortDescription:
      "Deeply carved botanical timber tray expressing quiet sculptural relief across warm dark wood.",
    editorialDescription: [
      "Combining functional poise with sculptural detail, this shallow carved tray celebrates rhythmic chinar and floral motifs in low-lustre dark timber.",
      "Equally suited to private libraries, hotel suites and retail display vitrines.",
    ],
    heritageContext:
      "Inspired by Kashmir’s celebrated woodcarving aesthetic and naturalistic relief traditions.",
    provenanceStatement:
      "Editable gallery study; specific timber certification and dimensions supplied only when confirmed.",
    mainImage: "/images/objects/walnut-tray-main.webp",
    mainImageAlt:
      "Dark carved timber tray featuring intricate floral relief in soft natural gallery lighting",
    galleryImages: [
      {
        src: "/images/objects/walnut-tray-main.webp",
        alt: "Studio photograph of Carved Botanical Timber Tray",
        caption: "Relief carving profile",
      },
      {
        src: "/images/collections/kashmiri-heritage.webp",
        alt: "Kashmiri Heritage showcase",
        caption: "Collection context",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: false,
    relatedSlugs: ["kashmiri-floral-casket", "carved-timber-architectural-bracket"],
  },
  {
    slug: "heritage-filigree-casket",
    referenceCode: "AAG-JC-01",
    title: "Granulated Metalwork Adornment & Case",
    collectionSlug: "jewellery-collectibles",
    collectionTitle: "Jewellery & Collectibles",
    classification: "Contemporary Decorative Object",
    shortDescription:
      "Intimate heritage-inspired metal adornment accompanied by an understated sculptural display study.",
    editorialDescription: [
      "Bridging personal ornament and cabinet sculpture, this representative study showcases traditional Indian granulation and architectural clasp proportions.",
      "Intended for boutique collectors and gallery showcases seeking finely detailed small-scale works.",
    ],
    heritageContext:
      "Reflects enduring South and North Indian goldsmithing and silver ornament aesthetics.",
    provenanceStatement:
      "Representative piece; metal purity, weights and dimensions are documented only upon direct confirmation.",
    mainImage: "/images/objects/jewellery-study-main.webp",
    mainImageAlt:
      "Heritage-inspired handcrafted metal adornment placed beside a textured stone tray",
    galleryImages: [
      {
        src: "/images/objects/jewellery-study-main.webp",
        alt: "Overhead gallery photograph of heritage adornment study",
        caption: "Cabinet presentation",
      },
      {
        src: "/images/collections/jewellery-collectibles.webp",
        alt: "Jewellery and collectibles flatlay on slate",
        caption: "Material detail",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: true,
    relatedSlugs: ["antique-toned-pendant-study", "kashmiri-floral-casket"],
  },
  {
    slug: "antique-toned-pendant-study",
    referenceCode: "AAG-JC-02",
    title: "Temple-Motif Pendant Study",
    collectionSlug: "jewellery-collectibles",
    collectionTitle: "Jewellery & Collectibles",
    classification: "Heritage-Inspired Reproduction",
    shortDescription:
      "Sculptural medallion study drawing upon classic architectural dome and lotus geometry.",
    editorialDescription: [
      "Miniature architecture rendered at wearable scale—this medallion form translates temple finial geometry into a poised collectible object.",
    ],
    heritageContext:
      "Inspired by classic South Indian ornamental silhouettes without implying historical age.",
    provenanceStatement:
      "Contemporary heritage-inspired ornament; material specifications confirmed per piece.",
    mainImage: "/images/collections/jewellery-collectibles.webp",
    mainImageAlt:
      "Temple-motif pendant study resting on charcoal slate in quiet lighting",
    galleryImages: [
      {
        src: "/images/collections/jewellery-collectibles.webp",
        alt: "Temple-Motif Pendant Study on slate",
        caption: "Primary cabinet display",
      },
      {
        src: "/images/objects/jewellery-study-main.webp",
        alt: "Companion jewellery study",
        caption: "Detail proportion view",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: false,
    relatedSlugs: ["heritage-filigree-casket", "stone-nandi-keepsake"],
  },
  {
    slug: "stone-nandi-keepsake",
    referenceCode: "AAG-SK-01",
    title: "Carved Stone Architectural Study Miniature",
    collectionSlug: "souvenirs-keepsakes",
    collectionTitle: "Souvenirs & Keepsakes",
    classification: "Heritage-Inspired Sculptural Piece",
    shortDescription:
      "Compact desk-scale carved stone form suited to cultural gifting and museum retail.",
    editorialDescription: [
      "A refined miniature sculptural object echoing the quiet weight and poise of monumental South Indian stonework in a format proportioned for desks, bookshelves and curated hospitality gifts.",
    ],
    heritageContext:
      "Reflects Mahabalipuram’s living stone-carving sensibility at intimate keepsake scale.",
    provenanceStatement:
      "Contemporary crafted keepsake; exact stone origin and dimensions confirmed upon order enquiry.",
    mainImage: "/images/collections/souvenirs-keepsakes.webp",
    mainImageAlt:
      "Small-scale carved stone architectural keepsake arranged inside an archival linen tray",
    galleryImages: [
      {
        src: "/images/collections/souvenirs-keepsakes.webp",
        alt: "Keepsake collection in archival tray",
        caption: "Archival gifting presentation",
      },
      {
        src: "/images/objects/stele-detail.webp",
        alt: "Carved stone surface close-up",
        caption: "Tactile stone finish",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: false,
    relatedSlugs: ["bronze-lotus-paperweight", "lotus-relief-architectural-stele"],
  },
  {
    slug: "bronze-lotus-paperweight",
    referenceCode: "AAG-SK-02",
    title: "Cast Bronze Lotus Desk Object",
    collectionSlug: "souvenirs-keepsakes",
    collectionTitle: "Souvenirs & Keepsakes",
    classification: "Contemporary Decorative Object",
    shortDescription:
      "Tactile solid-form desk study celebrating the timeless eight-petalled lotus motif.",
    editorialDescription: [
      "Compact, weighty and understated in finish, this lotus desk piece brings an architectural touch of Indian heritage to private studies and executive gifts.",
    ],
    heritageContext:
      "Draws upon traditional lotus geometry prevalent across classical Indian sculpture and metalwork.",
    provenanceStatement:
      "Contemporary decorative keepsake; alloy and packaging options confirmed upon trade enquiry.",
    mainImage: "/images/objects/bronze-lamp-detail.webp",
    mainImageAlt:
      "Patinated bronze lotus-inspired small decorative desk object on warm limestone",
    galleryImages: [
      {
        src: "/images/objects/bronze-lamp-detail.webp",
        alt: "Close-up of cast bronze lotus object",
        caption: "Surface finish study",
      },
      {
        src: "/images/collections/souvenirs-keepsakes.webp",
        alt: "Curated keepsake assortment",
        caption: "Gift presentation context",
      },
    ],
    specifications: {},
    isRepresentativePlaceholder: true,
    featuredOnHome: false,
    relatedSlugs: ["stone-nandi-keepsake", "ceremonial-bronze-oil-vessel"],
  },
];

export function getObjectsByCollection(collectionSlug: string): GalleryObject[] {
  return galleryObjects.filter((obj) => obj.collectionSlug === collectionSlug);
}

export function getObjectBySlugs(
  collectionSlug: string,
  objectSlug: string
): GalleryObject | undefined {
  return galleryObjects.find(
    (obj) => obj.collectionSlug === collectionSlug && obj.slug === objectSlug
  );
}

export function getFeaturedObjects(): GalleryObject[] {
  return galleryObjects.filter((obj) => obj.featuredOnHome);
}

export function getRelatedObjects(object: GalleryObject): GalleryObject[] {
  return object.relatedSlugs
    .map((slug) => galleryObjects.find((item) => item.slug === slug))
    .filter((item): item is GalleryObject => Boolean(item));
}
