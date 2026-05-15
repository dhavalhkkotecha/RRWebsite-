export type ProductCategory =
  | "rfid-readers"
  | "rfid-oem-modules"
  | "rfid-smart-cards"
  | "rfid-tags"
  | "rfid-wristbands"
  | "special-hard-tags"
  | "evaluation-kits";

export type Frequency = "LF" | "HF" | "UHF";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: ProductCategory;
  frequency: Frequency;
  shortDescription: string;
  description: string;
  specifications: ProductSpec[];
  features: string[];
  image: string;
  badge?: string;
}

export const productCategories: { id: ProductCategory; label: string; icon: string }[] = [
  { id: "rfid-readers", label: "RFID Readers", icon: "cpu" },
  { id: "rfid-oem-modules", label: "RFID OEM Modules", icon: "circuit-board" },
  { id: "rfid-smart-cards", label: "RFID Smart Cards", icon: "credit-card" },
  { id: "rfid-tags", label: "RFID Tags", icon: "tag" },
  { id: "rfid-wristbands", label: "RFID Wristbands / Tokens", icon: "watch" },
  { id: "special-hard-tags", label: "Special / Hard Tags", icon: "shield" },
  { id: "evaluation-kits", label: "Evaluation Kits", icon: "package" },
];

export const products: Product[] = [
  // ─── UHF Readers ───────────────────────────────────────────────────────
  {
    id: "rruhfr03r",
    slug: "high-performance-uhf-reader-rruhfr03r",
    name: "High Performance UHF Reader",
    sku: "RRUHFR03R",
    category: "rfid-readers",
    frequency: "UHF",
    badge: "Best Seller",
    shortDescription:
      "High-performance integrated UHF reader powered by Impinj E710 chip operating at 865–867 MHz.",
    description:
      "The RRUHFR03R is RapidRadio's flagship Ultra High Frequency integrated RFID reader. Built around the industry-leading Impinj E710 chip, it delivers exceptional read rates and long-range performance for demanding industrial and enterprise applications. Ideal for inventory management, asset tracking, and large-scale access control deployments.",
    specifications: [
      { label: "Frequency", value: "865–867 MHz (UHF)" },
      { label: "Chip", value: "Impinj E710" },
      { label: "Standard", value: "ISO 18000-6C / EPC Class 1 Gen 2" },
      { label: "Antenna", value: "Internal" },
      { label: "Interface", value: "USB / Ethernet" },
      { label: "Read Range", value: "Up to 5 m (with internal antenna)" },
      { label: "Output Power", value: "Configurable 0–33 dBm" },
    ],
    features: [
      "Impinj E710 chip for superior performance",
      "ISO 18000-6C / EPC Class 1 Gen 2 compliant",
      "Compact form factor with integrated antenna",
      "Multiple host interface options",
      "Easy-to-use SDK and API",
      "Suitable for 10+ industries",
    ],
    image: "/images/products/rruhfr03r.jpg",
  },
  {
    id: "rruhfr01",
    slug: "rfid-uhf-desktop-reader-writer-ethernet",
    name: "UHF Desktop Reader/Writer (Ethernet)",
    sku: "RRUHFR01",
    category: "rfid-readers",
    frequency: "UHF",
    shortDescription:
      "Compact UHF desktop reader/writer with Ethernet interface for ISO 18000-6C tags.",
    description:
      "The RRUHFR01 is a compact and reliable UHF desktop RFID reader/writer designed for fixed-point reading in retail, library, and industrial settings. It connects via Ethernet, making it easy to integrate into existing network infrastructure. Reads and writes all standard EPC Class 1 Gen 2 UHF tags.",
    specifications: [
      { label: "Frequency", value: "865–867 MHz (UHF)" },
      { label: "Standard", value: "ISO 18000-6C / EPC C1 G2" },
      { label: "Antenna", value: "Internal" },
      { label: "Interface", value: "Ethernet" },
      { label: "Power", value: "5V, 2A" },
    ],
    features: [
      "Plug-and-play Ethernet connectivity",
      "Compact ABS plastic enclosure",
      "EPC Class 1 Gen 2 read/write support",
      "Works with RapidRadio SDK",
      "Low power consumption",
    ],
    image: "/images/products/rruhfr01.jpg",
  },
  {
    id: "rruhfr01-usb",
    slug: "rfid-uhf-desktop-reader-writer-usb",
    name: "UHF Desktop Reader/Writer (USB)",
    sku: "RRUHFR01U",
    category: "rfid-readers",
    frequency: "UHF",
    shortDescription:
      "Compact UHF desktop reader/writer with USB interface for rapid deployment.",
    description:
      "The USB variant of the RRUHFR01 provides plug-and-play UHF RFID reading for computers and embedded systems. Ideal for point-of-sale, kiosk, and desktop applications where a simple USB connection is preferred over network integration.",
    specifications: [
      { label: "Frequency", value: "865–867 MHz (UHF)" },
      { label: "Standard", value: "ISO 18000-6C / EPC C1 G2" },
      { label: "Antenna", value: "Internal" },
      { label: "Interface", value: "USB 2.0" },
      { label: "Power", value: "USB Bus Powered" },
    ],
    features: [
      "USB bus-powered, no external supply needed",
      "Plug-and-play on Windows, Linux, macOS",
      "EPC Class 1 Gen 2 read/write",
      "Compact form factor",
    ],
    image: "/images/products/rruhfr01u.jpg",
  },
  // ─── HF Readers ────────────────────────────────────────────────────────
  {
    id: "rrhfoem04-eth",
    slug: "rfid-hf-desktop-reader-writer-ethernet",
    name: "HF Desktop Reader/Writer (Ethernet)",
    sku: "RRHFOEM04",
    category: "rfid-readers",
    frequency: "HF",
    shortDescription:
      "Ready-to-use 13.56 MHz HF RFID desktop reader with Ethernet, supports ISO 15693, ISO 18000-3, ISO 14443A.",
    description:
      "The RRHFOEM04 is a robust, multi-standard HF RFID desktop reader/writer with built-in Ethernet connectivity. It is compatible with a wide range of global HF standards including ISO 15693, ISO 18000-3, and ISO 14443A, making it suitable for library automation, access control, and healthcare applications.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standards", value: "ISO 15693, ISO 18000-3, ISO 14443A" },
      { label: "Antenna", value: "Inbuilt" },
      { label: "Interface", value: "Ethernet" },
      { label: "Enclosure", value: "ABS Plastic" },
    ],
    features: [
      "Multi-standard HF protocol support",
      "Network-ready via Ethernet",
      "ABS plastic enclosure for durability",
      "Full SDK and driver support",
      "Accessories included",
    ],
    image: "/images/products/rrhfoem04.jpg",
  },
  // ─── OEM Modules ───────────────────────────────────────────────────────
  {
    id: "rrhfoem09",
    slug: "hf-rfid-portable-reader-writer-rrhfoem09",
    name: "HF RFID Portable Reader/Writer",
    sku: "RRHFOEM09",
    category: "rfid-oem-modules",
    frequency: "HF",
    badge: "Popular",
    shortDescription:
      "Small and portable 13.56 MHz HF RFID reader with inbuilt antenna, NFC compatible.",
    description:
      "The RRHFOEM09 is a compact, handheld HF RFID OEM module perfect for portable applications and rapid prototyping. It operates at 13.56 MHz and is compatible with all major HF global standards including NFC, making it versatile for a wide range of applications from smart shelf reading to mobile access control.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standards", value: "ISO 15693, ISO 18000-3, ISO 14443A, NFC" },
      { label: "Antenna", value: "Inbuilt" },
      { label: "Form Factor", value: "Compact / Portable" },
      { label: "SDK", value: "Yes — easy to understand API" },
    ],
    features: [
      "Small and portable form factor",
      "NFC compatible",
      "Multi-standard HF support",
      "Easy-to-use API and SDK",
      "Ideal for OEM integration",
      "Low power consumption",
    ],
    image: "/images/products/rrhfoem09.jpg",
  },
  {
    id: "rrhfoem7g",
    slug: "hf-rfid-oem-reader-rrhfoem7g",
    name: "HF RFID OEM Reader (Multiprotocol)",
    sku: "RRHFOEM7G",
    category: "rfid-oem-modules",
    frequency: "HF",
    shortDescription:
      "Low-cost multiprotocol HF RFID reader with inbuilt antenna supporting ISO 14443A and ISO 15693.",
    description:
      "The RRHFOEM7G is a cost-effective multiprotocol HF RFID OEM module designed for high-volume integration projects. Its small footprint and low cost make it ideal for access control panels, attendance systems, and embedded product designs.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standards", value: "ISO 14443A, ISO 15693" },
      { label: "Antenna", value: "Inbuilt" },
      { label: "Form Factor", value: "OEM Module" },
    ],
    features: [
      "Low cost for high-volume projects",
      "Multiprotocol HF support",
      "Compact OEM form factor",
      "Ideal for attendance and access systems",
    ],
    image: "/images/products/rrhfoem7g.jpg",
  },
  {
    id: "rruhfoem09",
    slug: "uhf-rfid-portable-reader-writer-rruhfoem09",
    name: "UHF RFID Portable Reader/Writer",
    sku: "RRUHFOEM09",
    category: "rfid-oem-modules",
    frequency: "UHF",
    shortDescription:
      "Portable 865–867 MHz UHF RFID reader/writer with inbuilt antenna for ISO 18000-6C tags.",
    description:
      "The RRUHFOEM09 is a portable UHF RFID OEM module with an integrated antenna, ideal for handheld reading scenarios such as inventory counting, asset auditing, and field operations. It operates at 865–867 MHz and is fully compatible with ISO 18000-6C and EPC Class 1 Gen 2 standards.",
    specifications: [
      { label: "Frequency", value: "865–867 MHz (UHF)" },
      { label: "Standards", value: "ISO 18000-6C, EPC Class 1 Gen 2" },
      { label: "Antenna", value: "Inbuilt" },
      { label: "Form Factor", value: "Portable OEM" },
    ],
    features: [
      "Portable UHF reading capability",
      "Inbuilt antenna for compact deployment",
      "ISO 18000-6C / EPC C1G2 compatible",
      "Ideal for field and handheld applications",
    ],
    image: "/images/products/rruhfoem09.jpg",
  },
  // ─── Smart Cards ───────────────────────────────────────────────────────
  {
    id: "rrhfsm01",
    slug: "rfid-hf-mifare-smart-card",
    name: "HF RFID Mifare Smart Card",
    sku: "RRHFSM01",
    category: "rfid-smart-cards",
    frequency: "HF",
    shortDescription:
      "13.56 MHz Mifare Classic plain white PVC smart card. Pack of 10 / 50.",
    description:
      "The RRHFSM01 is a plain white PVC HF RFID smart card based on the widely-used Mifare Classic technology. Blank and ready for custom printing or encoding, these cards are suitable for access control, library management, events, and identification applications.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standard", value: "ISO 14443A / Mifare Classic" },
      { label: "Memory", value: "1 KB" },
      { label: "Dimension", value: "85.5 × 54 × 0.8 mm (CR80)" },
      { label: "Material", value: "PVC" },
    ],
    features: [
      "Plain white, ready for printing",
      "Mifare Classic compatible",
      "Durable PVC construction",
      "Available in packs of 10 and 50",
    ],
    image: "/images/products/rrhfsm01.jpg",
  },
  {
    id: "rrhfsm05",
    slug: "rfid-hf-mifare-desfire-ev1-4k-smart-card",
    name: "HF RFID Mifare DESFire EV1 4K Smart Card",
    sku: "RRHFSM05",
    category: "rfid-smart-cards",
    frequency: "HF",
    shortDescription:
      "NXP DESFire EV1 4K ISO 14443 PVC blank smart card with enhanced security.",
    description:
      "The RRHFSM05 is a premium HF smart card built on the NXP MIFARE DESFire EV1 4K platform. With triple-DES and AES encryption, it offers significantly stronger security than standard Mifare Classic cards, making it ideal for financial applications, secure access control, and transit ticketing.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standard", value: "ISO 14443A / DESFire EV1" },
      { label: "Memory", value: "4 KB" },
      { label: "Encryption", value: "3DES / AES-128" },
      { label: "Dimension", value: "85.5 × 54 × 0.8 mm (CR80)" },
    ],
    features: [
      "NXP DESFire EV1 — advanced security",
      "3DES and AES-128 hardware encryption",
      "4 KB of organised memory",
      "Ideal for high-security applications",
      "Pack of 5",
    ],
    image: "/images/products/rrhfsm05.jpg",
  },
  {
    id: "rfid-uhf-smart-card",
    slug: "rfid-uhf-smart-card",
    name: "UHF RFID Smart Card",
    sku: "RRUHFSM01",
    category: "rfid-smart-cards",
    frequency: "UHF",
    shortDescription:
      "Credit-card sized UHF RFID smart card operating at 865–867 MHz for long-range identification.",
    description:
      "The RRUHFSM01 is a credit-card form factor UHF RFID card that enables long-range hands-free identification. Perfect for vehicle access control, employee tracking, and large-venue management where readers need to detect cards from several meters away.",
    specifications: [
      { label: "Frequency", value: "865–867 MHz (UHF)" },
      { label: "Standard", value: "ISO 18000-6C / EPC C1 G2" },
      { label: "Dimension", value: "85.5 × 54 × 0.8 mm (CR80)" },
      { label: "Read Range", value: "Up to 3 m" },
    ],
    features: [
      "Long-range UHF identification",
      "Credit-card form factor",
      "EPC Class 1 Gen 2 compliant",
      "Ideal for vehicle and personnel tracking",
    ],
    image: "/images/products/rruhfsm01.jpg",
  },
  {
    id: "rfid-hf-mifare-4k-smart-card",
    slug: "rfid-hf-mifare-4k-smart-card",
    name: "HF RFID Mifare 4K Smart Card",
    sku: "RRHFSM04",
    category: "rfid-smart-cards",
    frequency: "HF",
    shortDescription:
      "13.56 MHz Mifare Classic 4K PVC smart card with larger memory for complex applications.",
    description:
      "The RRHFSM04 Mifare Classic 4K card provides four times the memory of the standard 1K card, allowing more data to be stored directly on the card. It's ideal for multi-application environments such as university campuses where the same card is used for library access, canteen payments, and door entry.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standard", value: "ISO 14443A / Mifare Classic 4K" },
      { label: "Memory", value: "4 KB" },
      { label: "Dimension", value: "85.5 × 54 × 0.8 mm (CR80)" },
    ],
    features: [
      "4 KB memory for multi-application use",
      "Mifare Classic 4K technology",
      "Plain white for custom printing",
      "ISO 14443A compliant",
    ],
    image: "/images/products/rrhfsm04.jpg",
  },
  // ─── NFC Tags ──────────────────────────────────────────────────────────
  {
    id: "rrhfnfc01",
    slug: "rfid-nfc-ntag213-sticker",
    name: "HF NFC NTAG213 Sticker",
    sku: "RRHFNFC01",
    category: "rfid-tags",
    frequency: "HF",
    shortDescription:
      "13.56 MHz ISO 14443A NFC Type 2 NTAG213 sticker tag, 40×26 mm. Pack of 10.",
    description:
      "The RRHFNFC01 is a compact NFC sticker based on the popular NTAG213 chip. It can be read by all NFC-enabled smartphones without requiring any special hardware, making it perfect for smart marketing, product authentication, asset tagging, and interactive consumer applications.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Standard", value: "ISO 14443A / NFC Type 2" },
      { label: "Chip", value: "NTAG213" },
      { label: "Memory", value: "144 bytes NDEF" },
      { label: "Dimension", value: "40 × 26 mm" },
    ],
    features: [
      "Readable by all NFC smartphones",
      "NTAG213 chip — widely supported",
      "Sticker form factor for easy attachment",
      "NDEF pre-formatted",
      "Pack of 10",
    ],
    image: "/images/products/rrhfnfc01.jpg",
  },
  // ─── LF Cards ──────────────────────────────────────────────────────────
  {
    id: "rrlfkf01",
    slug: "lf-rfid-proximity-smart-card",
    name: "LF RFID Proximity Smart Card",
    sku: "RRLFKF01",
    category: "rfid-smart-cards",
    frequency: "LF",
    shortDescription:
      "125 KHz LF proximity thin plain white smart card, compatible with standard EM4100 readers.",
    description:
      "The RRLFKF01 is a standard 125 KHz Low Frequency proximity card compatible with the widely deployed EM4100 / EM4102 read-only protocol. These cards are commonly used in existing legacy access control systems and time-and-attendance installations where backward compatibility is required.",
    specifications: [
      { label: "Frequency", value: "125 KHz (LF)" },
      { label: "Standard", value: "EM4100 / EM4102" },
      { label: "Memory", value: "Read Only (64-bit ID)" },
      { label: "Dimension", value: "85.5 × 54 × 0.8 mm (CR80)" },
    ],
    features: [
      "125 KHz EM4100 compatible",
      "Thin, standard credit-card format",
      "Works with legacy access systems",
      "Plain white for custom printing",
      "Pack of 50",
    ],
    image: "/images/products/rrlfkf01.jpg",
  },
  // ─── Evaluation Kits ───────────────────────────────────────────────────
  {
    id: "rrhfek02",
    slug: "hf-rfid-evaluation-kit-rrhfek02",
    name: "HF RFID Evaluation Kit",
    sku: "RRHFEK02",
    category: "evaluation-kits",
    frequency: "HF",
    badge: "Developer Pick",
    shortDescription:
      "Complete HF 13.56 MHz RFID evaluation kit with reader, sample tags and cards, and SDK.",
    description:
      "The RRHFEK02 Evaluation Kit is the fastest way to prototype and evaluate HF RFID for your application. The kit includes an HF reader, a selection of sample smart cards and tags covering multiple standards, full SDK with documented APIs, and sample code to get you started in minutes.",
    specifications: [
      { label: "Frequency", value: "13.56 MHz (HF)" },
      { label: "Includes", value: "1× HF Reader, Sample Tags/Cards, USB Cable, SDK" },
      { label: "Standards Covered", value: "ISO 15693, ISO 14443A, NFC" },
      { label: "Interface", value: "USB" },
    ],
    features: [
      "Everything needed to start evaluation",
      "Multi-standard HF coverage",
      "Full SDK with sample code",
      "Detailed documentation included",
      "Ideal for developers and system integrators",
    ],
    image: "/images/products/rrhfek02.jpg",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}
