export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: "1",
    category: "General RFID",
    question: "What is RFID and how does it work?",
    answer:
      "RFID (Radio Frequency Identification) is an auto-identification technology that uses radio waves to identify and track items. An RFID system comprises tags (attached to items), readers (devices that emit radio waves and receive responses), and software to process the data. When a tagged item enters a reader's field, the tag responds with its stored data — no line-of-sight or manual scanning required.",
  },
  {
    id: "2",
    category: "General RFID",
    question: "What is the difference between LF, HF, and UHF RFID?",
    answer:
      "These refer to different radio frequency bands. LF (Low Frequency, 125 KHz) has a very short read range (~10 cm) and is used for animal tagging and legacy access control. HF (High Frequency, 13.56 MHz) has a range of up to 1 m and is used for library management, smart cards, and NFC. UHF (Ultra High Frequency, 865–867 MHz in India) can read up to 10 m and is used for supply chain, retail inventory, and asset tracking. Each band has different properties in relation to liquids, metals, and environmental interference.",
  },
  {
    id: "3",
    category: "General RFID",
    question: "Can RFID tags be read through packaging or walls?",
    answer:
      "RFID tags can be read through most non-metallic, non-liquid materials including cardboard, plastic, and thin wood. However, metal objects block or reflect radio waves and water/liquids absorb them, which can reduce read range or prevent reads altogether. For items on metal surfaces, specialised on-metal tags are available. UHF signals can be affected more severely than HF signals by environmental interference.",
  },
  {
    id: "4",
    category: "General RFID",
    question: "What is the read range of passive RFID tags?",
    answer:
      "Read range depends on frequency and power. Typical ranges: LF ~10 cm, HF up to 1 m (usually 10–30 cm in practice), UHF up to 10 m. These figures can vary significantly based on the antenna size of the tag, reader power output, environmental conditions, and whether the item is near metal or liquid.",
  },
  {
    id: "5",
    category: "Products & Technology",
    question: "What RFID products does RapidRadio offer?",
    answer:
      "RapidRadio offers a comprehensive range of RFID hardware across all frequency bands: RFID Readers (HF and UHF, desktop and portable), RFID OEM Modules for integration into custom hardware, RFID Smart Cards (Mifare Classic, DESFire EV1, UHF), RFID Tags (NFC stickers, LF proximity cards), RFID Wristbands and Tokens, Special/Hard RFID Tags for metal surfaces, and Evaluation Kits for rapid prototyping.",
  },
  {
    id: "6",
    category: "Products & Technology",
    question: "Do RapidRadio readers come with an SDK?",
    answer:
      "Yes. All RapidRadio readers include a software development kit (SDK) with a well-documented API. The SDK supports multiple programming languages and platforms. Sample code and application notes are provided to help developers get started quickly. Our technical team is also available to assist with software integration.",
  },
  {
    id: "7",
    category: "Products & Technology",
    question: "What is the RRHFEK02 Evaluation Kit and who is it for?",
    answer:
      "The RRHFEK02 HF RFID Evaluation Kit is designed for developers, researchers, and system integrators who want to evaluate and prototype HF RFID applications. The kit includes an HF reader, a selection of sample tags and smart cards covering multiple HF standards (ISO 15693, ISO 14443A, NFC), a USB cable, and a full SDK with sample code. It allows you to get a working prototype up and running within hours of unboxing.",
  },
  {
    id: "8",
    category: "Products & Technology",
    question: "Which RapidRadio reader should I choose for NFC smartphone integration?",
    answer:
      "For applications involving NFC smartphones, you need a reader that supports ISO 14443A (the underlying standard for NFC Type 2, 3, and 4 tags). All of RapidRadio's HF readers (RRHFOEM09, RRHFOEM04, RRHFOEM7G) support ISO 14443A. Additionally, for consumer-facing deployments where end-users use their own NFC-enabled smartphones, you don't necessarily need a reader — smartphones themselves act as readers for NFC tags.",
  },
  {
    id: "9",
    category: "Implementation",
    question: "How much does it cost to implement RFID?",
    answer:
      "RFID implementation costs depend on several factors: tag costs (from a few rupees for standard HF stickers to hundreds of rupees for hard metal tags), reader costs (ranging from a few thousand to lakhs depending on type), middleware and software (custom development or off-the-shelf), installation including electrical and network connectivity, and training. For a pilot project, costs can be quite modest — especially with our evaluation kits. Contact us for a project-specific quotation.",
  },
  {
    id: "10",
    category: "Implementation",
    question: "Can RFID integrate with our existing ERP or WMS software?",
    answer:
      "Yes. RapidRadio's readers provide data output via standard interfaces (USB, Ethernet) and our SDK enables data to be fed into any software platform. We have successfully integrated RFID readers with SAP, Oracle EBS, custom ERP systems, and various warehouse management systems. Our SDK supports REST API output, database direct writes, and custom integration protocols.",
  },
  {
    id: "11",
    category: "Implementation",
    question: "Do you provide on-site installation and support?",
    answer:
      "Yes. RapidRadio provides full support throughout the deployment phase, including site surveys, installation guidance, software integration support, and on-site commissioning for larger projects. Post-deployment, we offer technical support via phone, email, and chat. Our office is based in Ahmedabad with the ability to support projects across India.",
  },
  {
    id: "12",
    category: "Implementation",
    question: "What industries has RapidRadio deployed RFID solutions in?",
    answer:
      "RapidRadio has executed projects in more than 10 different industries, including: Library and Education, Access Control and Security, Healthcare and Pharmaceuticals, Retail and Apparel, Supply Chain and Logistics, Manufacturing and Industrial, Automotive, Agriculture, Hospitality and Events, and Government and Public Sector.",
  },
  {
    id: "13",
    category: "Products & Technology",
    question: "Is Mifare DESFire more secure than Mifare Classic?",
    answer:
      "Yes, significantly. Mifare Classic uses a proprietary cipher (CRYPTO1) that has known vulnerabilities and can be cloned with readily available hardware. Mifare DESFire EV1 and later versions use AES-128 hardware encryption, mutual authentication, and diversified keys — making card cloning practically infeasible. For new high-security deployments (financial, government, enterprise), we always recommend DESFire EV1 or later.",
  },
  {
    id: "14",
    category: "General RFID",
    question: "How many tags can an RFID reader read simultaneously?",
    answer:
      "UHF readers using the EPC Class 1 Gen 2 protocol can read hundreds of tags per second using anti-collision algorithms. HF readers can typically read several tags simultaneously in a read zone. The exact number depends on the reader's processing capability, antenna configuration, and the density of tags in the field. For high-density scenarios, UHF is recommended.",
  },
  {
    id: "15",
    category: "General RFID",
    question: "What is the lifespan of RFID tags?",
    answer:
      "Passive RFID tags have no battery and therefore an indefinite theoretical lifespan — their operational life is limited by physical wear and tear. Most passive tags are rated for 100,000+ read/write cycles and will last many years in normal conditions. Hard tags (ABS or stainless steel enclosures) used in industrial environments are rated for harsher conditions including temperature extremes, vibration, and chemicals.",
  },
];
