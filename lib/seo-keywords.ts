export interface KeywordCluster {
  id: string;
  label: string;
  keywords: string[];
}

export interface SeoGuideSection {
  heading: string;
  body: string[];
}

export interface SeoGuideFaq {
  question: string;
  answer: string;
}

export interface SeoGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  summary: string;
  readTime: string;
  keywords: string[];
  sections: SeoGuideSection[];
  faqs: SeoGuideFaq[];
  ctaLabel: string;
  ctaHref: string;
}

export const KEYWORD_CLUSTERS: KeywordCluster[] = [
  {
    id: 'core-vape',
    label: 'Core Torch Carts & Vape Products',
    keywords: [
      'torch cart',
      'torch carts',
      'torch cart vape',
      'torch cart weed',
      'torch disposable cart',
      'torch disposable carts',
      'torch cart disposable',
      'torch thc cart',
      'torch thc carts',
      'torch thca cart',
      'torch weed cart',
      'torch live resin carts',
      'torch mango cart',
      'diamond torch cart',
      'black torch cart',
      'torch cart pen',
      'torch cart brand',
      'torch cart flavors',
      'torch cart for sale',
      'torch cart price',
      'how much are torch carts',
      'how much is a torch cart',
      'torch cart amazon',
    ],
  },
  {
    id: 'sizes-reviews',
    label: 'Sizes & Reviews',
    keywords: [
      'torch 1g cart',
      'torch cart 1g',
      'torch cart 2g',
      'torch carts 2g',
      'torch 2 gram carts',
      'torch 2.2 gram cart',
      'torch 3.5g cart',
      'torch 3.5 gram cart',
      'torch 3.5 g cart',
      'torch carts 3.5',
      'torch 3.5g cart review',
      'torch 3.5 g cart review',
      '4 gram torch cart',
      'torch 4g cart',
      'torch 5g cart',
    ],
  },
  {
    id: 'safety-legitimacy',
    label: 'Safety, Authenticity & Reviews',
    keywords: [
      'are torch carts good',
      'are torch carts real',
      'is torch a good cart brand',
      'are torch carts safe',
      'do torch carts have pesticides',
      'fake torch cart',
      'are torch carts bad for you',
      'are torch carts boof',
      'are torch carts delta 8',
      'are torch carts fake',
      'are torch carts legit',
      'are torch diamond carts real',
    ],
  },
  {
    id: 'usage-troubleshooting',
    label: 'Usage & Troubleshooting',
    keywords: [
      'how to turn on a torch cart',
      'how to turn on torch cart',
      'how to use a torch cart',
      'how to use torch cart',
      'torch cart not hitting',
      'why is my torch cart not working',
      'what does e2 mean on a torch cart',
    ],
  },
  {
    id: 'welding-cutting',
    label: 'Welding & Cutting Torch Carts',
    keywords: [
      'oxy acetylene torch cart',
      'acetylene torch cart',
      'cutting torch cart',
      'welding torch cart',
      'torches cart',
      'harbor freight torch cart',
      'oxygen acetylene torch cart',
      'harbor freight cutting torch cart',
      'cutting torch cart harbor freight',
      'harper torch cart',
      'torch bottle cart',
      'torch tank cart',
      'torch cart harbor freight',
      'torch cart wheels',
      'oxy acetylene torch kit with tanks and cart',
      'propane torch cart',
      'torch cart with firewall',
      'anthony torch cart',
      'custom torch cart',
      'cutting torch bottle cart',
      'cutting torch cart for sale',
      'cutting torch cart tractor supply',
      'cutting torch cart wheels',
      'cutting torch tank cart',
      'cutting torch tanks and cart',
      'cylinder torch cart',
      'double torch cart',
      'gas torch cart',
      'heavy duty torch cart',
      'milwaukee torch cart',
      'northern tool torch cart',
      'oxy acetylene torch kit with cart',
      'oxy propane torch cart',
      'plasma torch cart',
      'saf t cart torch cart',
      'safety torch cart',
      'saftcart torch cart',
      'small torch cart',
      'sumner torch cart',
      'torch cart replacement wheels',
      'torch cart tractor supply',
      'torch cart wheels replacement',
      'where to put the torch on a welding cart',
    ],
  },
  {
    id: 'diy-osha',
    label: 'DIY Torch Cart Plans & OSHA Rules',
    keywords: [
      'cutting torch cart ideas',
      'cutting torch cart plans',
      'diy cutting torch cart',
      'diy torch cart',
      'homemade cutting torch cart',
      'homemade torch cart',
      'how to build a cutting torch cart',
      'how to make a cutting torch cart',
      'how to make a torch cart',
      'how to make a torch cart youtube',
      'osha approved torch cart',
      'osha torch cart regulations',
      'oxy acetylene torch cart plans',
      'torch cart ideas',
      'torch cart plans',
    ],
  },
  {
    id: 'lookalikes',
    label: 'Name Lookalikes & Gaming FAQs',
    keywords: [
      'tommy armour torch push cart',
      'minecraft torch cart battery',
      'can u grow cartes by torch light',
      'can u grow cartes by torch light in minecraft',
      'can u grow carts by torch light in minecraft',
    ],
  },
];

export const ALL_SEO_KEYWORDS: string[] = Array.from(
  new Set(KEYWORD_CLUSTERS.flatMap((cluster) => cluster.keywords))
);

export const SEO_GUIDES: SeoGuide[] = [
  {
    slug: 'torch-carts-buyers-guide',
    title: 'Torch Carts Buyer Guide: Sizes, Flavors, Live Resin & Pricing',
    metaTitle: 'Torch Carts Guide: 1g, 2g, 3.5g, 5g Sizes, Flavors & Price',
    metaDescription:
      'Compare official Torch Carts sizes (1g, 2g, 2.2g, 3.5g, 4g, 5g), live resin & THCA flavors like Torch Mango, diamond carts, and pricing.',
    category: 'Product Guide',
    summary:
      'Complete breakdown of Torch Carts vape options including 510 thread cartridges, disposables, gram capacities, strain flavors, and typical retail pricing.',
    readTime: '5 min read',
    keywords: [
      ...KEYWORD_CLUSTERS[0].keywords,
      ...KEYWORD_CLUSTERS[1].keywords,
    ],
    sections: [
      {
        heading: 'What Are Torch Carts?',
        body: [
          'Torch Carts refers to the lineup of hemp-derived 510 thread cartridges and rechargeable all-in-one disposable vape pens produced by the Torch cart brand. Shoppers searching for a torch cart, torch cart vape, torch weed cart, or torch thc cart typically look for formulations featuring THCA, liquid diamonds, live resin terpenes, or Delta-8 blends.',
          'Popular finishes and editions include the sleek black torch cart hardware, diamond torch cart releases, and tropical terpene profiles such as the torch mango cart alongside rotating Sativa, Indica, and Hybrid torch cart flavors.',
        ],
      },
      {
        heading: 'Comparing Sizes: 1g, 2g, 2.2g, 3.5g, 4g & 5g',
        body: [
          'Compact 1g options (torch 1g cart / torch cart 1g) suit occasional users who prefer quick flavor rotation with a standard 510 battery pen. Mid-size torch cart 2g, torch carts 2g, torch 2 gram carts, and the torch 2.2 gram cart balance portability with longer session life.',
          'High-capacity releases—including the torch 3.5g cart (also searched as torch 3.5 gram cart, torch 3.5 g cart, or torch carts 3.5), the 4 gram torch cart / torch 4g cart, and the Torch5 collection torch 5g cart—are built with rechargeable USB-C cores and ceramic coils to maintain consistent vapor output down to the final draw.',
        ],
      },
      {
        heading: 'Torch 3.5g Cart Review Summary',
        body: [
          'In our torch 3.5g cart review (torch 3.5 g cart review), customers consistently highlight smooth airflow, preheat functionality, bold botanical and live resin terpene aroma, and strong value per gram compared to smaller disposable carts. Pairing a torch live resin cart or torch thca cart with proper low-voltage draws preserves flavor throughout the tank.',
        ],
      },
      {
        heading: 'How Much Are Torch Carts?',
        body: [
          'If you are wondering how much are torch carts or how much is a torch cart, pricing depends on capacity and extract tier. Torch cart price ranges generally reflect 1g cartridges at the entry tier, 2g–2.2g disposables in the middle, and 3.5g–5g Torch5 live resin or liquid diamond devices at the top value tier. Orders on Torch Carts for sale here require a $100 minimum order and ship discreetly within the United States.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where can I buy official Torch Carts for sale?',
        answer:
          'You can browse official Torch Carts 510 cartridges, torch disposable carts, torch live resin carts, and Torch5 editions directly in our online shop with third-party lab COA links. Authentic hemp-derived vapes are not sold on Amazon.',
      },
      {
        question: 'What is the difference between a torch disposable cart and a torch cart pen?',
        answer:
          'A torch cart disposable comes pre-filled with an integrated rechargeable battery ready to use out of the box. A 510-thread torch cart attaches separately to a rechargeable torch cart pen battery.',
      },
      {
        question: 'How much is a torch cart?',
        answer:
          'Exact torch cart price varies by size (1g, 2g, 2.2g, 3.5g, 4g, or 5g) and extract formulation such as liquid diamonds or live resin. Check individual product pages in our catalog for current pricing and discounts like TORCH20.',
      },
    ],
    ctaLabel: 'Browse All Torch Carts',
    ctaHref: '/shop',
  },
  {
    slug: 'are-torch-carts-real-safe-legit',
    title: 'Are Torch Carts Real, Safe & Legit? Authenticity & Lab Guide',
    metaTitle: 'Are Torch Carts Real, Safe & Legit? Fake Check & Lab COAs',
    metaDescription:
      'Find out if Torch Carts are real, legit, good, or safe. Learn how to spot fake torch carts, check pesticide lab COAs, and understand Delta-8 vs THCA.',
    category: 'Safety & Verification',
    summary:
      'Direct answers to common buyer questions about Torch Carts quality, pesticides, third-party lab testing, Delta-8 vs. THCA, and avoiding counterfeit hardware.',
    readTime: '4 min read',
    keywords: [...KEYWORD_CLUSTERS[2].keywords, 'torch cart amazon'],
    sections: [
      {
        heading: 'Are Torch Carts Real & Legit?',
        body: [
          'Yes—Torch is an established hemp-derived brand, which is why shoppers frequently search are torch carts real, are torch carts legit, and are torch diamond carts real. Because popular brands attract counterfeits, always verify batch numbers and purchase directly from verified retailers rather than unverified marketplaces or listings like torch cart amazon.',
          'When evaluating is torch a good cart brand or are torch carts good, look for batch-matched Certificates of Analysis (COAs) confirming cannabinoid potency, Farm Bill compliance (<0.3% Delta-9 THC by dry weight), and contaminant screening.',
        ],
      },
      {
        heading: 'Do Torch Carts Have Pesticides? Safety & Boof Checks',
        body: [
          'Queries like are torch carts safe, are torch carts bad for you, are torch carts boof, and do torch carts have pesticides usually stem from untested counterfeit vapes. A genuine product from an authorized source publishes independent ISO-accredited lab panels covering potency, heavy metals, residual solvents, and pesticides.',
          'Check every box for crisp printing, intact tamper seals, matching strain stickers, and scannable batch codes. Any listing missing verifiable lab reports or showing unusually cheap bulk pricing should be treated as a potential fake torch cart.',
        ],
      },
      {
        heading: 'Are Torch Carts Delta-8 or THCA?',
        body: [
          'Torch produces multiple product lines—some formulas contain Delta-8 THC (answering are torch carts delta 8), while newer collections focus on THCA live resin, liquid diamonds, and blended cannabinoid profiles. Always read the cannabinoid breakdown on the product page and its matching COA before purchasing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I spot a fake torch cart?',
        answer:
          'Check for spelling errors on packaging, missing QR codes or invalid batch COAs, thin or leaking glass, faded strain labels, and listings on general marketplaces that prohibit regulated hemp vapes.',
      },
      {
        question: 'Are Torch Carts safe for adults 21+?',
        answer:
          'Only purchase authentic, batch-tested products intended strictly for adults 21+ and review the published lab results page for pesticide, solvent, and potency testing before use.',
      },
      {
        question: 'Are Torch Carts sold on Amazon?',
        answer:
          'No. Official THC-A, Delta-8, and live resin Torch Carts are not sold on Amazon. Search results for "torch cart amazon" typically point to unrelated welding equipment or unauthorized accessories.',
      },
    ],
    ctaLabel: 'View Lab Results & COAs',
    ctaHref: '/lab-results',
  },
  {
    slug: 'how-to-use-torch-cart-troubleshooting',
    title: 'How to Use a Torch Cart: Turn On, Not Hitting & E2 Error Fixes',
    metaTitle: 'How to Turn On & Use a Torch Cart | Not Hitting & E2 Fix',
    metaDescription:
      'Step-by-step instructions on how to turn on a Torch Cart, use preheat mode, fix a torch cart not hitting, and troubleshoot the E2 error code.',
    category: 'Usage & Support',
    summary:
      'Practical troubleshooting guide covering startup clicks, airflow clogs, charging tips, and screen error indicators on Torch Carts disposables and 510 batteries.',
    readTime: '4 min read',
    keywords: KEYWORD_CLUSTERS[3].keywords,
    sections: [
      {
        heading: 'How to Turn On & Use a Torch Cart',
        body: [
          'For button-activated models, knowing how to turn on a torch cart (how to turn on torch cart) starts with five rapid clicks of the power button within two seconds to unlock the device. On screen-equipped models, the display illuminates to confirm power.',
          'When learning how to use a torch cart (how to use torch cart), press the button twice for a gentle preheat cycle if the oil feels thick, take steady 3–5 second draws, and click five times again to power off before storing upright at room temperature.',
        ],
      },
      {
        heading: 'Torch Cart Not Hitting or Not Working',
        body: [
          'If you notice a torch cart not hitting or wonder why is my torch cart not working, check four common causes: (1) Low battery—charge via USB-C using a standard low-wattage adapter until full; (2) Power lock—verify the device is turned on with five rapid clicks; (3) Minor airflow clog—run a preheat cycle or gently clear the mouthpiece with warm airflow; (4) Loose 510 connection—on cartridge batteries, gently wipe the metal contact pin and screw the cartridge finger-tight.',
        ],
      },
      {
        heading: 'What Does E2 Mean on a Torch Cart?',
        body: [
          'On digital display disposables and smart 510 batteries, what does e2 mean on a torch cart typically indicates a connection, airflow sensor, or short-circuit protection alert rather than an empty tank. Allow the device to cool for a minute, ensure the airflow vent is unobstructed, recharge the battery briefly, and test a gentle preheat. If E2 persists after charging, reach out to support with your batch number.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many clicks turn on a Torch Cart?',
        answer:
          'Most button-activated Torch Carts turn on or off with 5 rapid clicks. Two rapid clicks activate preheat mode, and 3 clicks cycle voltage settings on variable-voltage models.',
      },
      {
        question: 'Why is my Torch Cart blinking and not hitting?',
        answer:
          'A blinking light usually signals a depleted battery, a loose 510 contact, or draw-timeout protection. Recharge via USB-C and avoid blocking the bottom airflow holes.',
      },
      {
        question: 'What does E2 mean on a Torch Cart screen?',
        answer:
          'E2 generally points to an internal coil resistance or circuit-protection error. Let the unit rest upright, check for residue or blocked vents, charge briefly, and contact support if the code remains.',
      },
    ],
    ctaLabel: 'Contact Support',
    ctaHref: '/contact',
  },
  {
    slug: 'welding-cutting-torch-cart-guide',
    title: 'Torch Carts vs. Oxy-Acetylene Welding & Cutting Torch Carts',
    metaTitle: 'Torch Cart vs Welding & Cutting Torch Cart Guide',
    metaDescription:
      'Searching for oxy acetylene torch cart, Harbor Freight, Harper, Saf-T-Cart, or welding tank carts? Read our clear disambiguation & hardware overview.',
    category: 'Disambiguation Guide',
    summary:
      'Helpful distinction for visitors searching welding, cutting, propane, or plasma torch tank carts—covering cylinder carts, wheels, firewalls, and major brands.',
    readTime: '5 min read',
    keywords: KEYWORD_CLUSTERS[4].keywords,
    sections: [
      {
        heading: 'Important Note: Vape Store vs. Welding Equipment',
        body: [
          'TorchCarts.com specializes exclusively in hemp-derived Torch Carts vape cartridges, disposables, and gummies—not industrial gas cylinder hand trucks or oxy-acetylene equipment. If you arrived here searching for an oxy acetylene torch cart, oxygen acetylene torch cart, acetylene torch cart, cutting torch cart, welding torch cart, or general torches cart, this quick reference covers what industrial buyers typically look for.',
        ],
      },
      {
        heading: 'Common Welding & Cutting Torch Cart Types',
        body: [
          'Metalworkers choose cylinder hand trucks based on tank size and fuel gas: a propane torch cart or oxy propane torch cart handles fuel/oxygen heating setups; a plasma torch cart supports plasma cutter consoles and leads; a small torch cart suits portable HVAC rigs; and a heavy duty torch cart, double torch cart, or torch bottle cart / torch tank cart / cylinder torch cart carries full-size industrial cylinders securely.',
          'Many shops also buy bundled packages such as an oxy acetylene torch kit with tanks and cart, oxy acetylene torch kit with cart, cutting torch bottle cart, cutting torch tank cart, or cutting torch tanks and cart. Look for steel retainer chains, dedicated hose hooks, and a torch cart with firewall (steel barrier plate separating oxygen from fuel gas).',
        ],
      },
      {
        heading: 'Well-Known Industrial Brands & Retailers',
        body: [
          'When comparing a cutting torch cart for sale or gas torch cart, popular retail and manufacturer searches include harbor freight torch cart (harbor freight cutting torch cart / cutting torch cart harbor freight / torch cart harbor freight), cutting torch cart tractor supply (torch cart tractor supply), northern tool torch cart, harper torch cart, anthony torch cart, milwaukee torch cart, sumner torch cart, and saf t cart torch cart (safety torch cart / saftcart torch cart).',
        ],
      },
      {
        heading: 'Torch Cart Wheels & Where to Put the Torch',
        body: [
          'Flat-free pneumatic or solid rubber torch cart wheels / cutting torch cart wheels improve rolling stability over shop floors and gravel. When worn, search for exact axle bore dimensions when ordering torch cart replacement wheels or torch cart wheels replacement.',
          'For anyone asking where to put the torch on a welding cart: hang unlit torch handles and coiled hoses on dedicated side hooks clear of cylinder valves, wheels, and hot slag—and always shut off tank valves and bleed hoses before storing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does TorchCarts.com sell Harbor Freight or Harper welding torch carts?',
        answer:
          'No. We only sell hemp-derived Torch Carts vapes, disposables, and gummies. For industrial welding or cutting torch carts, check specialty welding suppliers, Tractor Supply, Northern Tool, or Harbor Freight.',
      },
      {
        question: 'What is a torch cart with firewall?',
        answer:
          'A welding cylinder cart equipped with a steel barrier plate between the oxygen tank and the fuel gas tank (acetylene or propane) to help satisfy OSHA separation guidelines on wheeled rigs.',
      },
      {
        question: 'Where should you put the torch on a welding cart?',
        answer:
          'Store the turned-off torch handle and coiled hose on welded side hangers away from sharp edges, regulator gauges, and rolling wheels after bleeding line pressure.',
      },
    ],
    ctaLabel: 'Visit Torch Carts Vape Shop',
    ctaHref: '/shop',
  },
  {
    slug: 'diy-torch-cart-plans-osha-safety',
    title: 'DIY Cutting Torch Cart Plans, Ideas & OSHA Safety Overview',
    metaTitle: 'DIY Torch Cart Plans, Ideas & OSHA Regulations Overview',
    metaDescription:
      'Explore overview notes on DIY cutting torch cart plans, homemade torch cart ideas, building steps, and OSHA torch cart firewall regulations.',
    category: 'Disambiguation Guide',
    summary:
      'Reference overview answering searches for homemade and custom torch cart plans, YouTube build lookups, and OSHA cylinder cart safety requirements.',
    readTime: '4 min read',
    keywords: KEYWORD_CLUSTERS[5].keywords,
    sections: [
      {
        heading: 'Planning a Custom or DIY Cutting Torch Cart',
        body: [
          'Fabricators exploring cutting torch cart ideas, torch cart ideas, cutting torch cart plans, oxy acetylene torch cart plans, or torch cart plans generally map out tank diameters, wheel clearance, baseplate thickness, and hose-rack placement before cutting steel.',
          'Whether sketching a diy torch cart, diy cutting torch cart, homemade torch cart, homemade cutting torch cart, or custom torch cart, key priorities include a low center of gravity, solid gusseted axles, dual steel securing chains, and a balanced upright handle for smooth tilting.',
        ],
      },
      {
        heading: 'How to Build or Make a Cutting Torch Cart',
        body: [
          'Typical step-by-step builds referenced in how to build a cutting torch cart, how to make a cutting torch cart, how to make a torch cart, and video tutorials (how to make a torch cart youtube) follow a straightforward sequence: measure cylinders, weld a steel deck plate, attach upright support frames with dual locking chains, mount heavy-duty wheels on a solid axle, add hose/torch hangers, and finish with a protective steel firewall partition.',
        ],
      },
      {
        heading: 'OSHA Approved Torch Cart & Regulations',
        body: [
          'When reviewing osha approved torch cart guidelines and osha torch cart regulations, remember that stored oxygen and fuel-gas cylinders generally require minimum separation distances (20 feet or a 5-foot-high noncombustible firewall barrier with a 30-minute fire-resistance rating). Always consult current official OSHA 29 CFR 1910.253 standards and local fire codes for workplace compliance.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What makes a torch cart OSHA compliant?',
        answer:
          'Workplace carts typically require secure cylinder restraints, stable wheelbases, valve protection caps when transported off-cart, and a compliant steel firewall divider if oxygen and fuel cylinders remain mounted together between uses.',
      },
      {
        question: 'Does TorchCarts.com sell DIY welding cart kits or blueprints?',
        answer:
          'No. TorchCarts.com is a hemp-derived vape storefront. This guide is provided purely to help visitors searching industrial terms quickly find the right information.',
      },
    ],
    ctaLabel: 'Return to Torch Carts Home',
    ctaHref: '/',
  },
  {
    slug: 'torch-cart-name-lookalikes',
    title: 'Torch Cart Lookalikes: Golf Push Carts & Minecraft Torch Carts',
    metaTitle: 'Tommy Armour Torch Push Cart & Minecraft Torch Cart FAQs',
    metaDescription:
      'Looking for the Tommy Armour Torch push cart, Minecraft torch cart battery, or growing carrots by torch light? Quick disambiguation answers.',
    category: 'Disambiguation Guide',
    summary:
      'Brief guide clearing up unrelated product and gaming searches that share the "torch cart" phrasing.',
    readTime: '2 min read',
    keywords: KEYWORD_CLUSTERS[6].keywords,
    sections: [
      {
        heading: 'Tommy Armour Torch Push Cart (Golf)',
        body: [
          'Shoppers searching for the tommy armour torch push cart are looking for a collapsible golf bag push cart rather than Torch Carts vape hardware or welding carts. Check major sporting goods retailers for golf push cart availability, replacement straps, and umbrella holders.',
        ],
      },
      {
        heading: 'Minecraft Torch Cart & Growing Carrots by Torch Light',
        body: [
          'Gaming queries such as minecraft torch cart battery, can u grow cartes by torch light, can u grow cartes by torch light in minecraft, and can u grow carts by torch light in minecraft usually mix up Minecraft gameplay tips (light levels for crops like carrots) with unrelated search keywords.',
          'In standard Minecraft, crops such as carrots can grow underground or at night as long as nearby torches or light sources keep the block light level at 9 or above directly over the tilled farmland.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you grow carrots by torch light in Minecraft?',
        answer:
          'Yes. Placing torches close enough to keep the light level at 9 or higher above hydrated farmland allows carrots to grow even underground or during the night.',
      },
      {
        question: 'Is this site affiliated with Tommy Armour or Minecraft?',
        answer:
          'No. TorchCarts.com is an independent hemp-derived vape storefront offering THC-A carts, disposables, and gummies for adults 21+.',
      },
    ],
    ctaLabel: 'Shop Official Torch Carts',
    ctaHref: '/shop',
  },
];

export function getGuideBySlug(slug: string): SeoGuide | undefined {
  return SEO_GUIDES.find((guide) => guide.slug === slug);
}
