/* =========================================================
   AmorLumen Foundation — what the site tells AI agents
   One source for the JSON-LD, the Markdown homepage (/index.md and
   Accept: text/markdown), /llms.txt, the MCP server (/mcp) and its
   server card, and the in-browser WebMCP tools.
   Keep the facts here in step with the English copy in src/routes/index.tsx.
   ========================================================= */
import { SITE_CONFIG } from "./config";

export const SITE_URL = "https://amorlumenfoundation.org";

export const ORG = {
  name: "AmorLumen Foundation",
  alternateName: "AmorLumen",
  slogan: "Creating a LoVing World",
  description:
    "AmorLumen Foundation is a youth organization in Curaçao dedicated to self-love, personal growth and emotional awareness. It helps young people (ages 10–30) build self-worth, emotional awareness and resilience through interactive workshops in schools and communities.",
  foundingYear: "2022",
  founder: "Deveni Baloriano",
  locality: "Willemstad",
  country: "Curaçao",
  countryCode: "CW",
  email: SITE_CONFIG.contactEmail,
  ages: "10–30",
  studentsReached: "500+",
  schoolsReached: "10+",
  languages: ["Papiamentu", "English", "Spanish", "Dutch"],
  vision:
    "A LoVing World, where people choose compassion over judgment, connection over division and love over fear.",
  sameAs: [
    "https://www.instagram.com/amorlumenfoundation/",
    "https://www.facebook.com/share/1LdjSw7ncf/",
    "https://www.tiktok.com/@amorlumen",
    "https://ocbn.org/member/cmxj9e689040tl90kbwinxz3j",
  ],
  donation: {
    bank: "MCB Curaçao",
    accountHolder: "AmorLumen Foundation",
    accountNumber: "37376106",
    note: "Please mention “Donation” and your name in the payment description.",
  },
};

export const PROGRAMS = [
  {
    name: "Self-awareness",
    summary:
      "Understanding your own thoughts, emotions, behaviours and values. When young people truly understand their value, they make healthier decisions.",
    points: [
      "Who am I, and what do I value?",
      "How the way I think shapes how I see myself",
      "Discovering my strengths",
    ],
  },
  {
    name: "Emotional intelligence",
    summary:
      "Recognising, understanding and naming emotions, so young people learn to respond rather than react, and know that their emotions are valid.",
    points: [
      "Understanding what I feel and why",
      "Responding instead of reacting",
      "Emotions are valid, and they can be managed",
    ],
  },
  {
    name: "Resilience",
    summary:
      "Responding to failure and setbacks in constructive ways. A bad grade or a rejection is a moment, not an identity.",
    points: [
      "Challenging “I'm not good enough” beliefs",
      "Growing through setbacks",
      "Finding purpose that keeps you going",
    ],
  },
  {
    name: "Communication",
    summary:
      "Building healthy relationships and meaningful connections, and finding the confidence to speak up.",
    points: [
      "Expressing what I think and feel",
      "Healthy friendships and relationships",
      "Connection over comparison",
    ],
  },
  {
    name: "Personal responsibility",
    summary:
      "Recognising the impact you have on others, and taking responsibility for the light you bring into your family, school and community.",
    points: [
      "My choices and their impact",
      "Less dependence on outside approval",
      "Sharing my light with others",
    ],
  },
];

export const METHODS = [
  "Storytelling",
  "Guided reflection",
  "Group discussions",
  "Experiential activities",
  "Role-playing",
  "Creative exercises",
  "Practical action plans",
];

export const PATHWAY = [
  {
    stage: "Late primary school",
    text: "First conversations about emotions, self-worth and the light every child carries.",
  },
  {
    stage: "Secondary school",
    text: "Revisiting key concepts as students mature, deepening emotional skills during the years identity is formed.",
  },
  {
    stage: "Young adulthood",
    text: "Strengthening habits for lifelong well-being, purpose and positive influence in work and community.",
  },
];

export const TEAM = [
  { name: "Deveni Baloriano", roles: ["Founder", "LoVing Leader"] },
  { name: "Chidubem Sanokho", roles: ["Content Creator", "Editor"] },
  { name: "Luis Placencio", roles: ["Presenter", "Initiator", "Project Manager"] },
  { name: "Dhanee Martis", roles: ["Notetaker"] },
  { name: "Nathaniel de Lima", roles: ["Initiator", "Content Creator", "Editor"] },
  { name: "Kyana Ling", roles: ["Presenter", "Initiator", "Financial Management"] },
  { name: "Chandler Martis", roles: ["Presenter", "Initiator"] },
  { name: "Deshawn Clementina", roles: ["Initiator", "Content Creator"] },
];

export const PARTNERS = [
  "Marnix College Rio Canario",
  "Ancilla Domini VSBO",
  "St. Jozef VSBO",
  "Triniteit Pierre Lauffer College",
  "Fundashon Guia, Eduka i Forma",
  "St. Albertus College",
  "Skol Immanuel",
  "New Song College",
  "Johan Maurits",
];

export const IMPACT = [
  {
    when: "2022",
    text: "One idea: Deveni Baloriano noticed what young people in Curaçao were missing and shaped a project around self-love.",
  },
  { when: "October 2023", text: "The first classroom: 23 students in a single session." },
  {
    when: "School campaigns",
    text: "Large-scale campaigns reaching more than 200 students in a single visit, alongside small community sessions.",
  },
  {
    when: "Today",
    text: "Well over 500 students directly engaged through 10+ schools and youth organizations throughout Curaçao.",
  },
  {
    when: "What's next",
    text: "Starting in Curaçao and growing through the Caribbean. Planned: an annual AmorLumen Impact Day and charity walks.",
  },
];

export const CONTACT_TOPICS = {
  school: "Invite AmorLumen to my school",
  partner: "Partnership or sponsorship",
  donation: "Donation",
  question: "I'm a young person with a question",
  other: "Something else",
} as const;
export type ContactTopic = keyof typeof CONTACT_TOPICS;

/** Pages agents should read, in the order they appear in the sitemap and llms.txt. */
export const PAGES = [
  {
    path: "/",
    title: "Home",
    about: "Mission, programs, team, impact, partners, donations and the contact form",
  },
  { path: "/about", title: "About", about: "Who AmorLumen Foundation is, its story and vision" },
  {
    path: "/contact",
    title: "Contact",
    about: "Email, social profiles, location and how to invite the foundation",
  },
  {
    path: "/privacy",
    title: "Privacy notice",
    about: "What data the website collects and how it is used",
  },
  { path: "/terms", title: "Terms of use", about: "Conditions for using this website" },
];

/* ---------- JSON-LD ---------- */
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

function organizationNode(logoUrl: string) {
  return {
    "@type": ["NGO", "Organization"],
    "@id": ORG_ID,
    name: ORG.name,
    alternateName: ORG.alternateName,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: logoUrl },
    image: logoUrl,
    slogan: ORG.slogan,
    description: ORG.description,
    foundingDate: ORG.foundingYear,
    founder: { "@type": "Person", name: ORG.founder },
    email: `mailto:${ORG.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORG.locality,
      addressCountry: ORG.countryCode,
    },
    areaServed: { "@type": "Country", name: ORG.country },
    knowsLanguage: ["pap", "en", "es", "nl"],
    knowsAbout: [
      "Youth mental well-being",
      "Self-worth",
      "Emotional intelligence",
      "Resilience",
      "Life-skills education",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "general inquiries",
      email: ORG.email,
      url: `${SITE_URL}/contact`,
      availableLanguage: ORG.languages,
    },
    member: TEAM.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.roles.join(", ") })),
    sameAs: ORG.sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Workshops for young people (ages 10–30)",
      itemListElement: PROGRAMS.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${p.name} workshop`,
          description: p.summary,
          areaServed: ORG.country,
        },
      })),
    },
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${SITE_URL}/`,
    name: ORG.name,
    description: ORG.description,
    publisher: { "@id": ORG_ID },
    inLanguage: ["en", "pap", "es", "nl"],
  };
}

/** Full graph for the homepage. */
export function homeJsonLd(logoUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(logoUrl),
      websiteNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "AmorLumen Foundation — Creating a LoVing World | Curaçao",
        description: ORG.description,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en",
        primaryImageOfPage: { "@type": "ImageObject", url: logoUrl },
      },
      {
        "@type": "ItemList",
        name: "Workshop programs",
        itemListElement: PROGRAMS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: p.name,
            description: p.summary,
            provider: { "@id": ORG_ID },
          },
        })),
      },
    ],
  };
}

/** Smaller graph for the info pages (/about, /contact, /privacy, /terms). */
export function pageJsonLd(path: string, name: string, description: string, type = "WebPage") {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

/** Serialise for a <script type="application/ld+json">, safe against "</script>". */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/* ---------- Markdown ---------- */
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

export function homeMarkdown() {
  return `# ${ORG.name} — ${ORG.slogan}

> ${ORG.description}

- Website: ${SITE_URL}/
- Founded: ${ORG.foundingYear} in ${ORG.country}, by ${ORG.founder}
- Based in: ${ORG.locality}, ${ORG.country}
- Ages served: ${ORG.ages}
- Students reached: ${ORG.studentsReached}, through ${ORG.schoolsReached} schools and youth organizations
- Languages: ${ORG.languages.join(", ")}
- Contact: ${ORG.email} · ${SITE_URL}/contact

## Who we are

AmorLumen ("amor" = love, "lumen" = light) is a youth organization in Curaçao dedicated to **self-love, personal growth and emotional awareness**. We work in schools and communities so young people get the tools to understand themselves, build confidence and navigate life's challenges.

The idea began with founder ${ORG.founder}'s own experiences and observations of what many young people on the island face: self-doubt, low self-worth, social pressure, and too few safe spaces to talk openly about emotional well-being. In 2022, during a Brand Management course, the vision took shape and grew into a movement that reaches people through workshops, education and community engagement.

**Vision:** ${ORG.vision}

## Why it matters

At school, young people learn maths, languages and science, but very few are taught how to build self-worth or respond to failure. Everyday moments (a disappointing grade, rejection, comparison on social media, failure) can turn into beliefs such as "I'm not good enough". If these beliefs go unchallenged they become habits, habits become lifestyles, and lifestyles shape futures. That is why we believe **prevention matters more than intervention**.

## Programs

Evidence-informed, highly interactive programs that equip young people (ages ${ORG.ages}) with practical life skills before emotional, behavioural and social challenges become long-term barriers. Every session ends with concrete strategies they can use the same day.

${PROGRAMS.map((p) => `### ${p.name}\n\n${p.summary}\n\n${list(p.points)}`).join("\n\n")}

**How sessions work:** ${METHODS.join(", ")}.

**Long-term pathway** — not a one-off workshop, but a journey that grows with you:

${PATHWAY.map((s, i) => `${i + 1}. **${s.stage}:** ${s.text}`).join("\n")}

## Team

${list(TEAM.map((m) => `**${m.name}** — ${m.roles.join(", ")}`))}

## Impact

${list(IMPACT.map((s) => `**${s.when}:** ${s.text}`))}

## Schools and organizations we've worked with

${list([...PARTNERS, "And more schools and youth organizations"])}

## Get involved

- **Young people (10–30):** find out what a session feels like and bring AmorLumen to your school or group.
- **Schools, companies and organizations:** host a workshop, sponsor a school session, partner on CSR goals or support with a donation.
- **Invite us / ask a question:** email ${ORG.email} or use the contact form at ${SITE_URL}/#contact.

## Donate

Every donation helps us reach more young people in schools and communities across Curaçao. Transfer directly to our bank account:

- Bank: ${ORG.donation.bank}
- Account holder: ${ORG.donation.accountHolder}
- Account number: ${ORG.donation.accountNumber}

${ORG.donation.note}

## Contact

- Email: ${ORG.email}
${ORG.sameAs.map((u) => `- ${u}`).join("\n")}
- Based in ${ORG.locality}, ${ORG.country}

## More

${list(PAGES.slice(1).map((p) => `[${p.title}](${SITE_URL}${p.path}): ${p.about}`))}
`;
}

export function llmsTxt() {
  return `# ${ORG.name}

> ${ORG.description}

AmorLumen was founded in ${ORG.foundingYear} by ${ORG.founder} and is based in ${ORG.locality}, ${ORG.country}. It runs workshops on ${PROGRAMS.map((p) => p.name.toLowerCase()).join(", ")} for young people aged ${ORG.ages}, and has reached ${ORG.studentsReached} students through ${ORG.schoolsReached} schools and youth organizations. The website is available in ${ORG.languages.join(", ")}.

## Pages

- [Home](${SITE_URL}/): ${PAGES[0]?.about ?? ""}
- [Home as Markdown](${SITE_URL}/index.md): the full homepage content in plain Markdown
${PAGES.slice(1)
  .map((p) => `- [${p.title}](${SITE_URL}${p.path}): ${p.about}`)
  .join("\n")}

## Contact and support

- Email: ${ORG.email}
- Donations: bank transfer to ${ORG.donation.bank}, account ${ORG.donation.accountNumber} (${ORG.donation.accountHolder})
${ORG.sameAs.map((u) => `- ${u}`).join("\n")}

## For agents

- [MCP server card](${SITE_URL}/.well-known/mcp/server-card.json): read-only MCP server at ${SITE_URL}/mcp (Streamable HTTP, no authentication)
- [Sitemap](${SITE_URL}/sitemap.xml)
- In the browser, the homepage offers WebMCP tools (navigator.modelContext): get_organization_info, and the contact form as the declarative tool send_contact_message.
`;
}

/* ---------- MCP (server at /mcp, plus the server card) ---------- */
export const MCP_SERVER = {
  name: "org.amorlumenfoundation/site",
  title: "AmorLumen Foundation",
  version: "1.0.0",
};
export const MCP_LATEST_PROTOCOL = "2025-11-25";
export const MCP_PROTOCOL_VERSIONS = [
  MCP_LATEST_PROTOCOL,
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
];

const noInput = { type: "object", properties: {}, additionalProperties: false } as const;
const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

export const MCP_TOOLS = [
  {
    name: "get_organization_info",
    title: "About AmorLumen Foundation",
    description:
      "Everything on the AmorLumen Foundation homepage as Markdown: mission, programs, team, impact, partner schools, how to get involved, donation details and contact.",
    inputSchema: noInput,
    annotations: readOnly,
    run: () => homeMarkdown(),
  },
  {
    name: "list_programs",
    title: "List workshop programs",
    description:
      "The five workshop topics AmorLumen offers young people aged 10–30, with what each covers and how sessions work.",
    inputSchema: noInput,
    annotations: readOnly,
    run: () =>
      JSON.stringify(
        { ages: ORG.ages, programs: PROGRAMS, methods: METHODS, pathway: PATHWAY },
        null,
        2,
      ),
  },
  {
    name: "get_contact_and_donation_info",
    title: "Contact and donation details",
    description:
      "How to contact AmorLumen Foundation (email, social profiles, location, contact form) and the bank details for donations.",
    inputSchema: noInput,
    annotations: readOnly,
    run: () =>
      JSON.stringify(
        {
          email: ORG.email,
          contactForm: `${SITE_URL}/#contact`,
          contactTopics: Object.values(CONTACT_TOPICS),
          location: `${ORG.locality}, ${ORG.country}`,
          social: ORG.sameAs,
          donation: ORG.donation,
        },
        null,
        2,
      ),
  },
];

export function mcpServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: MCP_LATEST_PROTOCOL,
    supportedProtocolVersions: MCP_PROTOCOL_VERSIONS,
    name: MCP_SERVER.name,
    title: MCP_SERVER.title,
    serverInfo: MCP_SERVER,
    description: `Read-only information about ${ORG.name}, a youth organization in ${ORG.country}: mission, programs, team, impact, contact and donation details.`,
    websiteUrl: `${SITE_URL}/`,
    documentationUrl: `${SITE_URL}/llms.txt`,
    iconUrl: `${SITE_URL}/favicon.png`,
    endpoint: `${SITE_URL}/mcp`,
    transport: { type: "streamable-http", endpoint: `${SITE_URL}/mcp` },
    remotes: [{ type: "streamable-http", url: `${SITE_URL}/mcp` }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false, schemes: [] },
    tools: MCP_TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({
      name,
      title,
      description,
      inputSchema,
      annotations,
    })),
  };
}
