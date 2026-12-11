/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  LegaC [Health Sciences]: English copy
 *  ALL site copy lives here. Edit text without touching components.
 *  Anything marked  // PLACEHOLDER  must be replaced before launch.
 *  Guardrails: no medical claims, no cure / lifespan promises, no testimonials,
 *  no investment-product language. See CLAUDE.md.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const en = {
  /** Language of this dictionary (used for <html lang>). */
  lang: "en",

  meta: {
    title: "LegaC Health Sciences · Swiss health science & longevity group",
    description:
      "LegaC Health Sciences builds, owns and stewards companies in health science and longevity. Swiss holding, wholly owned by LegaC Capital AG, Zug.",
    siteUrl: "https://legac.health", // PLACEHOLDER: final domain
  },

  brand: {
    name: "LegaC",
    descriptor: "Health Sciences", // PLACEHOLDER: descriptor may change
    legalName: "LegaC Health Sciences AG", // PLACEHOLDER: confirm legal name
    established: "2026", // PLACEHOLDER: year of establishment
    parent: "LegaC Capital AG",
    parentUrl: "https://legac.capital",
    hq: "Zug",
    hqCoords: "47.1662°N · 8.5155°E",
  },

  nav: {
    items: [
      { id: "approach", label: "Approach" },
      { id: "companies", label: "Companies" },
      { id: "science", label: "Science" },
      { id: "ownership", label: "Ownership" },
      { id: "insights", label: "Insights" },
      { id: "contact", label: "Contact" },
    ],
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    theme: { light: "Light", dark: "Dark", label: "Toggle colour theme" },
  },

  locales: [
    { code: "en", label: "EN" },
    { code: "de", label: "DE" },
    { code: "fr", label: "FR" },
  ],

  hero: {
    index: "01",
    label: "Health science & longevity group",
    headline: ["Longer lives,", "built with patience."],
    descriptor:
      "A Swiss holding group that builds, owns and stewards companies in health science and longevity, measured in decades rather than quarters.",
    meta: ["Swiss Holding", "Est. 2026", "Zug"], // PLACEHOLDER: year
    scroll: "Scroll",
  },

  approach: {
    index: "02",
    label: "Approach",
    manifesto:
      "We build companies the way good science is done: slowly, carefully, and with the patience to be proven right by evidence rather than by narrative.",
    principles: [
      {
        n: "2.1",
        title: "Evidence before narrative",
        body: "We back what can be measured, reviewed and repeated. Claims follow data, never the other way round.",
      },
      {
        n: "2.2",
        title: "Capital with patience",
        body: "Family capital with no exit clock. Our companies can take the time that rigorous work requires.",
      },
      {
        n: "2.3",
        title: "Independence by design",
        body: "No outside shareholders, no fund structure. Decisions are made on merit, by the people accountable for them.",
      },
    ],
    marquee: [
      "Longevity",
      "Diagnostics",
      "Regenerative Medicine",
      "Preventive Care",
      "Clinical Research",
      "Nutrition Science",
      "Digital Health",
    ],
    timeline: {
      label: "Horizon",
      note: "Indicative milestones. Placeholder content.", // PLACEHOLDER
      items: [
        { year: "2026", title: "Group established", body: "LegaC Health Sciences founded in Zug as the health arm of the LegaC family." },
        { year: "2027", title: "First operating companies", body: "Initial portfolio companies onboarded under common governance." },
        { year: "2029", title: "Research partnerships", body: "Long-term collaborations with academic and clinical institutions." },
        { year: "2035", title: "Multi-jurisdiction platform", body: "Companies operating across Switzerland, Monaco, the UAE and beyond." },
        { year: "2050+", title: "Generational stewardship", body: "Ownership designed to outlast any single cycle, team or founder." },
      ],
    },
  },

  companies: {
    index: "03",
    label: "Companies",
    title: "A group of focused companies, each with its own mandate.",
    note: "Placeholder companies. Names, sectors and descriptions to be replaced.", // PLACEHOLDER
    visit: "Visit company",
    items: [
      // PLACEHOLDER: all five companies
      {
        id: "meridian",
        name: "Meridian Longevity Clinics",
        sector: "Longevity clinics",
        jurisdiction: "Switzerland · Monaco",
        office: "zug",
        description: "Physician-led preventive health assessments in a network of discreet clinics.",
        url: "#",
      },
      {
        id: "axial",
        name: "Axial Diagnostics",
        sector: "Diagnostics & biomarkers",
        jurisdiction: "Switzerland",
        office: "zug",
        description: "Laboratory diagnostics and biomarker panels developed to clinical-grade standards.",
        url: "#",
      },
      {
        id: "halden",
        name: "Halden Regenerative Lab",
        sector: "Regenerative medicine research",
        jurisdiction: "Germany · Switzerland",
        office: "munich",
        description: "Pre-clinical research into tissue repair and cellular regeneration.",
        url: "#",
      },
      {
        id: "corvel",
        name: "Corvel Nutrition Science",
        sector: "Nutrition science",
        jurisdiction: "Switzerland",
        office: "zug",
        description: "Evidence-based nutritional formulations, studied before they are sold.",
        url: "#",
      },
      {
        id: "stratum",
        name: "Stratum Digital Health",
        sector: "Digital health",
        jurisdiction: "United Arab Emirates",
        office: "dubai",
        description: "Secure software for longitudinal health data, built for clinicians and patients.",
        url: "#",
      },
    ],
  },

  science: {
    index: "04",
    label: "Science",
    title: "Research focus areas",
    intro:
      "Our companies work across six areas of the biology of healthy ageing. Each is pursued through peer-reviewed methods and clinical governance.",
    areas: [
      {
        id: "cell",
        title: "Cellular health",
        body: "How cells maintain function, signal and respond to stress over time.",
        detail: "Studied in validated laboratory models first. Human relevance is established step by step, never assumed.",
        topics: ["Senescence", "Autophagy", "Stress response"],
      },
      {
        id: "telomere",
        title: "Telomere biology",
        body: "The structure and maintenance of chromosome ends as a marker of cellular ageing.",
        detail: "Focused on reliable measurement: assays that give the same answer in different laboratories.",
        topics: ["Length measurement", "Telomerase regulation", "Assay standards"],
      },
      {
        id: "mitochondria",
        title: "Mitochondrial function",
        body: "Energy metabolism and its role in tissue resilience.",
        detail: "Linking cellular energy production to markers that can be followed over years.",
        topics: ["Bioenergetics", "Mitochondrial dynamics", "Metabolic markers"],
      },
      {
        id: "microbiome",
        title: "Microbiome",
        body: "The relationship between microbial communities and systemic health.",
        detail: "Observational and controlled studies, with sequencing methods published alongside the results.",
        topics: ["Gut–immune interaction", "Dietary patterns", "Sequencing methods"],
      },
      {
        id: "cardio",
        title: "Cardiovascular health",
        body: "Early, measurable indicators of vascular and cardiac function.",
        detail: "Combining established clinical measures with new signals, validated against each other.",
        topics: ["Vascular markers", "Lipid metabolism", "Wearable signals"],
      },
      {
        id: "cognitive",
        title: "Cognitive health",
        body: "Longitudinal study of cognition, sleep and neurological markers.",
        detail: "Long horizons by design: the questions that matter here take a decade to answer well.",
        topics: ["Sleep architecture", "Cognitive assessment", "Neurological markers"],
      },
    ],
    expand: "Read more",
    collapse: "Close",
    topicsLabel: "Topics",
    principles: {
      label: "Research principles",
      items: [
        { title: "Peer review", body: "Findings are submitted for independent review before they inform any public statement." },
        { title: "Transparency", body: "Methods, funding and conflicts of interest are disclosed in full." },
        { title: "Clinical governance", body: "Human research follows ethics approval, informed consent and applicable regulation in each jurisdiction." },
      ],
    },
  },

  presence: {
    index: "05",
    label: "Global presence",
    title: "Swiss at the centre. Present where the work is.",
    localTime: "Local time",
    map: {
      label: "Interactive map of group offices. Use the arrow keys to move between offices and Enter to open one.",
      companies: "Portfolio companies",
      none: "Group office. No portfolio company is headquartered here yet.",
      open: "Open office",
      close: "Close",
      hq: "Headquarters",
    },
    offices: [
      // PLACEHOLDER: confirm offices; "hub" = planned / placeholder
      { id: "zug", city: "Zug", country: "Switzerland", role: "Headquarters", tz: "Europe/Zurich", lat: 47.1662, lon: 8.5155 },
      { id: "monaco", city: "Monaco", country: "Monaco", role: "Office", tz: "Europe/Monaco", lat: 43.7384, lon: 7.4246 },
      { id: "dubai", city: "Dubai", country: "United Arab Emirates", role: "Office", tz: "Asia/Dubai", lat: 25.2048, lon: 55.2708 },
      { id: "munich", city: "Munich", country: "Germany", role: "Research hub", tz: "Europe/Berlin", lat: 48.1351, lon: 11.582 },
      { id: "singapore", city: "Singapore", country: "Singapore", role: "Planned hub", tz: "Asia/Singapore", lat: 1.3521, lon: 103.8198 },
    ],
  },

  ownership: {
    index: "06",
    label: "Ownership & governance",
    headline: ["One family.", "One standard.", "Built for generations."],
    body: [
      "LegaC Health Sciences is wholly owned by LegaC Capital AG, a Swiss single family office in Zug.",
      "Its capital is long-term family capital. There are no outside shareholders, no fund structure and no fund-raising.",
    ],
    statement: "The group does not accept third-party capital.",
    structure: {
      parent: { name: "LegaC Capital AG", role: "Single family office · Zug" },
      holding: { name: "LegaC Health Sciences", role: "Health science & longevity holding" },
      companiesLabel: "Portfolio companies",
    },
    figures: [
      { value: 5, suffix: "", label: "Portfolio companies" }, // PLACEHOLDER
      { value: 4, suffix: "", label: "Jurisdictions" }, // PLACEHOLDER
      { value: 0, suffix: "", label: "Outside shareholders" },
      { value: 50, suffix: "+", label: "Year horizon" },
    ],
    group: { label: "Part of the LegaC group", link: "legac.capital" },
    chart: {
      title: "Ownership by LegaC Capital AG",
      caption: "Intended structure, 2026 to 2076. Designed to stay unchanged.",
      years: ["2026", "2036", "2046", "2056", "2066", "2076"],
      value: "100%",
    },
  },

  insights: {
    index: "07",
    label: "Insights",
    title: "Notes from the group",
    readTime: "min read",
    items: [
      // PLACEHOLDER: articles
      { category: "Perspective", date: "2026-11-18", read: 6, title: "Why patient capital suits the science of ageing" },
      { category: "Research", date: "2026-10-02", read: 9, title: "Biomarkers, and the discipline of measuring slowly" },
      { category: "Governance", date: "2026-08-21", read: 5, title: "Clinical governance across four jurisdictions" },
      { category: "Group", date: "2026-06-30", read: 4, title: "Establishing LegaC Health Sciences in Zug" },
    ],
  },

  contact: {
    index: "08",
    label: "Contact",
    headline: "Start a conversation",
    intro:
      "For founders, scientists, institutions, clinics and press. All enquiries are reviewed by the office.",
    notice: "Unsolicited investment proposals are not accepted.",
    form: {
      name: "Name",
      email: "Email",
      organisation: "Organisation",
      interest: "Interest",
      interests: ["Founders & scientists", "Partner institutions & clinics", "Careers", "Press", "Other"],
      message: "Message",
      submit: "Send enquiry",
      sending: "Sending…",
      success: "Thank you. The office will review your enquiry.",
      error: "Something went wrong. Please write to us by email.",
      endpoint: "https://formspree.io/f/XXXXXXXX", // PLACEHOLDER: Formspree endpoint
      privacyNote: "Your details are used only to reply to your enquiry. See our",
      privacyLink: "Privacy notice",
      required: "Required",
    },
    address: ["LegaC Health Sciences AG", "Poststrasse 6", "6300 Zug", "Switzerland"], // PLACEHOLDER: confirm address
    email: "office@legac.health", // PLACEHOLDER
  },

  footer: {
    cities: "Zug · Monaco · Dubai",
    parentCredit: "LegaC Capital AG, Zug, Switzerland",
    legal: [
      { id: "imprint", label: "Imprint" },
      { id: "privacy", label: "Privacy" },
      { id: "terms", label: "Terms" },
      { id: "disclaimer", label: "Medical disclaimer" },
    ],
    disclaimer:
      "This website is operated by LegaC Health Sciences AG and is separate from the investment activities of LegaC Capital AG. Its content is for general information only. It is not medical advice and does not replace consultation with a qualified healthcare professional. Nothing on this website is an offer or solicitation to buy or sell any financial product or security.",
    copyright: "© 2026 LegaC Health Sciences AG", // PLACEHOLDER
  },

  /** Legal modal content. PLACEHOLDER: have counsel review before launch. */
  legal: {
    imprint: {
      title: "Imprint",
      rows: [
        ["Company", "LegaC Health Sciences AG"], // PLACEHOLDER
        ["Registered address", "Poststrasse 6, 6300 Zug, Switzerland"], // PLACEHOLDER
        ["Commercial register", "Handelsregisteramt des Kantons Zug"],
        ["UID", "CHE-XXX.XXX.XXX"], // PLACEHOLDER
        ["Represented by", "[Name], Member of the Board"], // PLACEHOLDER
        ["Shareholder", "LegaC Capital AG, Zug (100%)"],
        ["Email", "office@legac.health"], // PLACEHOLDER
      ],
    },
    privacy: {
      title: "Privacy",
      body: [
        "Controller: LegaC Health Sciences AG, Poststrasse 6, 6300 Zug, Switzerland.", // PLACEHOLDER
        "We process personal data in accordance with the Swiss Federal Act on Data Protection (FADP) and, where applicable, the EU General Data Protection Regulation (GDPR).",
        "Data you submit via the contact form (name, email, organisation, message) is used solely to respond to your enquiry and is transmitted via our form processor, Formspree. It is not used for marketing.",
        "With your consent, we use privacy-friendly, cookie-less analytics. Declining has no effect on the use of the site.",
        "You may request access to, correction or deletion of your data at any time by writing to the address above.",
      ],
    },
    terms: {
      title: "Terms",
      body: [
        "This website and its content are provided for general information. While we take care to keep information accurate, we give no warranty as to its completeness or currency.",
        "All content, including text, graphics and marks, is the property of LegaC Health Sciences AG or its group companies unless stated otherwise.",
        "Links to third-party websites are provided for convenience. We are not responsible for their content.",
        "Swiss law applies. Place of jurisdiction is Zug, Switzerland.",
      ],
    },
    disclaimer: {
      title: "Medical disclaimer",
      body: [
        "The information on this website is for general information purposes only and does not constitute medical advice, diagnosis or treatment.",
        "Always seek the advice of a qualified healthcare professional with any question regarding a medical condition.",
        "References to research areas describe the focus of our companies' work and are not claims about the efficacy of any product or service.",
        "This website is operated by LegaC Health Sciences AG and is separate from the investment activities of LegaC Capital AG. Nothing on this website is an offer or solicitation of any financial product.",
      ],
    },
    close: "Close",
  },

  cookies: {
    text: "We use only essential storage and, with your consent, cookie-less analytics.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy",
    label: "Cookie preferences",
  },
} as const;

export type Content = typeof en;
