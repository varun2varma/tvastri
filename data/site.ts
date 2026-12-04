/**
 * TVASTRI — single source of truth for all editable website content.
 *
 * Content direction comes from the head-architect brief (ChatGPT, Dec 2026).
 * Anything marked `CONFIRM` still needs a company decision before launch.
 * Never add client names, partner logos or numbers that are not verified.
 */

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const brand = {
  name: "TVASTRI",
  legalName: "TVASTRI INNOVATIONS PRIVATE LIMITED",
  legalNameDisplay: "TVASTRI Innovations Private Limited",
  tagline: "Technology • Innovation • Precision",
  footerTagline: "Turning ideas into intelligent solutions.",
} as const;

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */
export const company = {
  positioning: "We build technology that turns complex ideas into meaningful products, platforms and experiences.",
  summary:
    "TVASTRI Innovations is a Hyderabad-based technology company focused on software engineering, digital product development, intelligent automation and technology-led innovation.",
  story: [
    "TVASTRI Innovations is a technology company built around a simple belief: good technology should make complex things easier.",
    "We bring ideas to life through thoughtful engineering, purposeful design and continuous innovation. From digital products and business platforms to intelligent systems and immersive digital experiences, our work focuses on solving meaningful problems through technology.",
    "Our approach combines practical business understanding with strong engineering foundations. We build systems that are reliable, scalable, intuitive and designed for real-world use, not just impressive demonstrations.",
    "Our work spans automotive technology, enterprise software, digital experiences and AI-powered creative production. We are building TVASTRI as more than a technology services company: a place where products, ideas and ventures are conceived, engineered and grown.",
  ],
  mission:
    "To engineer meaningful technology that simplifies complexity, empowers businesses and improves the way people work and interact with the world.",
  vision:
    "To build a technology-driven company that creates impactful products, intelligent platforms and innovative ventures for a connected future.",
  pillars: [
    { title: "Who we are", copy: "TVASTRI is the parent technology company: engineering discipline, product thinking and creative problem-solving under one roof." },
    { title: "What we build", copy: "Products, platforms, software systems and digital experiences that we design, engineer and operate." },
    { title: "What we explore", copy: "Emerging technology, applied AI, creative production and new technology-led ventures." },
  ],
  founder: {
    name: "Sri Varun Varma",
    role: "Founder & Director · Technology & Product Engineering",
    bio: [
      "A software engineer and technology entrepreneur with 6+ years of experience in Java full-stack development, backend engineering, system architecture and digital product development.",
      "He leads the engineering of GarageST and TVASTRI's other technology initiatives, from system design and architecture through to implementation, and drives the company's work in AI-assisted film production and digital experiences.",
    ],
    expertise: ["Java & Spring Boot", "System architecture", "Flutter & React", "PostgreSQL", "Kafka, Docker & Kubernetes", "AI-assisted production"],
  },
  /** CONFIRM — second director's public title, bio and consent to appear on the About page. */
  leadershipNote: "TVASTRI Innovations Private Limited is led by two directors.",
  contact: {
    name: "Sri Varun Varma",
    designation: "Director",
    /** Project enquiries: contact page, contact form, footer. */
    email: "contact@tvastriinnovations.com",
    /** General information: careers, legal, newsletter. */
    infoEmail: "info@tvastriinnovations.com",
    phone: "+91 707 54 808 54",
    phoneHref: "tel:+917075480854",
    location: "Hyderabad, Telangana, India",
    website: "https://tvastriinnovations.com",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Solutions (used by nav, solutions cards, routes, footer)            */
/* ------------------------------------------------------------------ */
export type SolutionIcon = "cloud" | "code" | "ai" | "data" | "consulting" | "experience";

export type Solution = {
  slug: string;
  title: string;
  description: string;
  /** Extra copy revealed on hover / focus / tap. */
  detail: string;
  capabilities: string[];
  deliverables: string[];
  technologies: string[];
  /** Slugs from `projects` that demonstrate this capability. */
  proof: string[];
  icon: SolutionIcon;
};

export const solutions: Solution[] = [
  {
    slug: "software-engineering",
    title: "Custom Software & Product Engineering",
    description: "Web apps, mobile apps, enterprise platforms, APIs and digital products.",
    detail: "Product engineering from first prototype to production, built on maintainable, well-tested foundations.",
    capabilities: ["Web platforms", "Mobile applications", "APIs & integrations"],
    deliverables: ["Product discovery & scoping", "Flutter and React applications", "Spring Boot and Node.js backends", "Automated test suites", "Release to mobile and the web"],
    technologies: ["Java", "Spring Boot", "Flutter", "React", "Next.js", "PostgreSQL"],
    proof: ["garagest", "arudhra-realty"],
    icon: "code",
  },
  {
    slug: "cloud-engineering",
    title: "Cloud Engineering & Infrastructure",
    description: "Backend infrastructure, deployment, storage and integrations that stay dependable.",
    detail: "Deployment architecture, storage, real-time messaging and operations for systems that need to keep running.",
    capabilities: ["Deployment architecture", "Storage & integrations", "Containers & operations"],
    deliverables: ["Hosting and deployment pipelines", "Object storage and media handling", "Push notifications and real-time messaging", "Containerised services with Docker and Kubernetes"],
    technologies: ["Docker", "Kubernetes", "Kafka", "Firebase", "Cloudflare R2", "WebSockets"],
    proof: ["garagest"],
    icon: "cloud",
  },
  {
    slug: "ai-automation",
    title: "AI Engineering & Intelligent Automation",
    description: "AI-assisted workflows, automation and intelligent application features.",
    detail: "Applied AI and automation where it removes real friction, from production pipelines to in-app intelligence.",
    capabilities: ["Workflow automation", "AI-assisted tooling", "Generative media pipelines"],
    deliverables: ["Automated media processing pipelines", "AI-assisted content and asset workflows", "Speech, voice and transcription integration", "Automated quality-control checks"],
    technologies: ["ComfyUI", "Runway", "Whisper", "Kokoro", "FFmpeg", "Python"],
    proof: ["ai-film-production-studio", "the-last-location"],
    icon: "ai",
  },
  {
    slug: "data-analytics",
    title: "Data Engineering & Analytics",
    description: "Data processing, integration, database engineering and reporting.",
    detail: "Well-modelled databases, integrations and reporting that give teams one clear view of their operations.",
    capabilities: ["Database engineering", "Data integration", "Reporting"],
    deliverables: ["Relational data modelling", "Integration between systems", "Operational reporting"],
    technologies: ["PostgreSQL", "Hibernate", "Kafka", "Python"],
    proof: ["garagest"],
    icon: "data",
  },
  {
    slug: "technology-consulting",
    title: "Technology Strategy & Architecture",
    description: "Technical discovery, system architecture and engineering planning.",
    detail: "Structured technical discovery, architecture and technology choices that lead to clear decisions.",
    capabilities: ["Technical discovery", "System architecture", "Engineering planning"],
    deliverables: ["Architecture and integration design", "Technology selection", "Delivery and engineering roadmaps"],
    technologies: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Kubernetes"],
    proof: ["garagest"],
    icon: "consulting",
  },
  {
    slug: "digital-experiences",
    title: "Digital Experiences & Creative Technology",
    description: "Immersive web experiences, virtual tours and AI-assisted digital storytelling.",
    detail: "Interactive platforms, 360° experiences and cinematic content that make complex things easy to understand.",
    capabilities: ["Immersive web", "360° virtual tours", "Digital storytelling"],
    deliverables: ["Premium marketing and product websites", "Interactive 360° virtual tours", "3D rendering and visualisation", "AI-assisted video production"],
    technologies: ["Next.js", "React", "Photo Sphere Viewer", "Blender", "Remotion", "Godot"],
    proof: ["arudhra-realty", "ai-film-production-studio"],
    icon: "experience",
  },
];

/* ------------------------------------------------------------------ */
/* Products, ventures and work                                         */
/* ------------------------------------------------------------------ */
export type ProjectStatus = "Live" | "Product Preview" | "In development";
/** How a project relates to TVASTRI. Always shown on the card. */
export type ProjectRelation = "TVASTRI Product" | "Internal Initiative" | "Studio Production" | "Client Project";
export type ProjectVisual = "garage" | "studio" | "film" | "realty" | "mockingbird";

export type Project = {
  slug: string;
  /** "product" pages live at /products/[slug]; "work" pages at /case-studies/[slug]. */
  kind: "product" | "work";
  name: string;
  category: string;
  status: ProjectStatus;
  relation: ProjectRelation;
  tagline: string;
  summary: string;
  description: string[];
  problem: string[];
  built: string[];
  features: { title: string; description: string }[];
  tech: { group: string; items: string[] }[];
  facts?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  industries: string[];
  visual: ProjectVisual;
  /** Verified store listings; rendered as badges on the detail page (not on homepage cards). */
  stores?: { appStore?: string; googlePlay?: string };
  /** Real product screens (public/), shown on the detail page. */
  screens?: { src: string; title: string; caption: string }[];
  /** Real journey renders, shown on the detail page. */
  journey?: { src: string; step: string; title: string; caption: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "garagest",
    kind: "product",
    name: "GarageST",
    category: "Automotive Technology · SaaS",
    status: "Live",
    relation: "TVASTRI Product",
    tagline: "One garage. Many roles. One connected journey.",
    summary:
      "Smart garage management for automotive workshops, from the first booking to the delivered vehicle, with one job card connecting every role.",
    description: [
      "GarageST is a smart garage management platform for automotive workshops. Owners and managers see every job at a glance. Service advisors share digital estimates that customers approve on their phone. Technicians work from structured tasks. Billing follows the approved work through to payment, and customers follow their vehicle from check-in to delivery.",
      "At its centre is the job card: the single record for each vehicle visit. Inspection, estimate, repair tasks, quality check, invoice and payment, photos and videos, pickup and delivery trips and notifications all live on it, so nothing is typed twice.",
      "Every person sees the work that is theirs, in a workspace built for their role: owners, managers and service advisors, technicians, drivers, customers, cashiers, accountants and inventory managers.",
    ],
    problem: [
      "Disconnected customer and vehicle records",
      "Paper inspections with no photo evidence",
      "Estimates and approvals chased over phone calls",
      "No visibility into repair progress for owners or customers",
      "Quality checks skipped before invoicing",
      "Pickups and deliveries without tracking or verified handover",
      "Billing, payments and parts managed in separate tools",
    ],
    built: [
      "A 12-step service journey on one job card: booking, pickup, check-in, inspection, estimate, customer approval, repair, quality check, invoice, payment, delivery and job closure",
      "Nine role-based workspaces, each with only the actions that role needs",
      "Live pickup and delivery trips on a map with route, distance and ETA, plus a fleet map for owners",
      "Verified handover codes at pickup and delivery, with evidence photos",
      "Photo and video evidence carrying capture time and location, with background uploads that retry on poor networks",
      "Garage-level data isolation, private media behind short-lived links, and authenticated, token-based sessions",
    ],
    features: [
      { title: "Digital inspection", description: "Inspection templates guide technicians through each area; every complaint is inspected and recorded with photos and videos." },
      { title: "Estimate & approval", description: "An itemised estimate on the customer's phone, approved or rejected digitally, with a manager confirmation gate before repair." },
      { title: "Repair management", description: "Tasks per technician from assigned to completed; the job moves on only when every task is done." },
      { title: "Quality control", description: "Quality is verified before invoicing; a failed check returns the job to repair as rework." },
      { title: "Billing & invoices", description: "Invoices generated from the approved estimate, branded for the garage, with GST and payment status." },
      { title: "Pickup & delivery", description: "Customers choose a pickup point on a map; the garage assigns a driver, or the customer collects in person." },
      { title: "Live vehicle tracking", description: "Follow a trip with route, distance and ETA; owners see every driver on a fleet map." },
      { title: "Verified handover", description: "A handover code confirms the vehicle changed hands, at pickup and at delivery." },
      { title: "Notifications", description: "Workflow events reach the right person, with in-app history and unread badges." },
      { title: "Chat & calling", description: "Message from the booking, job card or trip and call in one tap; only people on the job can see it." },
      { title: "Finance & inventory", description: "Cashier, accountant and inventory workspaces: part payments, payment history, stock levels and parts issued to job cards." },
      { title: "Final service report", description: "Generated at job closure, in a customer version and a garage version." },
    ],
    tech: [
      { group: "App", items: ["Flutter", "Dart"] },
      { group: "Backend", items: ["Java", "Spring Boot", "Hibernate"] },
      { group: "Data", items: ["PostgreSQL"] },
      { group: "Infrastructure", items: ["Cloudflare R2", "Firebase Cloud Messaging", "STOMP / WebSocket", "OSRM routing"] },
    ],
    facts: [
      { label: "Service journey", value: "12 steps, booking to closure" },
      { label: "Role workspaces", value: "9" },
      { label: "Records per visit", value: "1 job card" },
    ],
    stores: {
      appStore: "https://apps.apple.com/app/garagest/id6831512873",
      googlePlay: "https://play.google.com/store/apps/details?id=com.garagest.app",
    },
    links: [
      { label: "Explore GarageST", href: "https://garagest.tvastriinnovations.com" },
      { label: "See how it works", href: "https://garagest.tvastriinnovations.com/#workflow" },
    ],
    industries: ["automotive"],
    visual: "garage",
    screens: [
      { src: "/projects/garagest/screen-estimate.png", title: "Estimate approval", caption: "Customers approve or reject an itemised estimate on their phone." },
      { src: "/projects/garagest/screen-trip.png", title: "Live vehicle journey", caption: "Pickup and delivery tracked on a map with distance and ETA." },
      { src: "/projects/garagest/screen-jobs.png", title: "Active jobs", caption: "Managers see every job card and what needs attention." },
      { src: "/projects/garagest/screen-technician.png", title: "Technician workspace", caption: "Assigned repair tasks, accepted, started and completed." },
      { src: "/projects/garagest/screen-driver.png", title: "Driver trips", caption: "Assigned trips, evidence capture and verified handover." },
      { src: "/projects/garagest/screen-invoice.png", title: "Invoice & payment", caption: "Invoices generated from the approved estimate, with GST." },
    ],
    journey: [
      { src: "https://garagest.tvastriinnovations.com/img/journey-photo/stage-01.webp", step: "Stage 1", title: "Booking at home", caption: "A customer books a service, optionally with pickup." },
      { src: "https://garagest.tvastriinnovations.com/img/journey-photo/stage-03.webp", step: "Stage 3", title: "Reception & job card", caption: "The vehicle arrives and its job card is opened." },
      { src: "https://garagest.tvastriinnovations.com/img/journey-photo/stage-06.webp", step: "Stage 6", title: "Repair", caption: "Technicians accept, start and complete assigned tasks." },
      { src: "https://garagest.tvastriinnovations.com/img/journey-photo/stage-09.webp", step: "Stage 9", title: "Delivery", caption: "A driver returns the car with a verified handover." },
    ],
  },
  {
    slug: "ai-film-production-studio",
    kind: "product",
    name: "TVASTRI AI Film Production Studio",
    category: "AI · Creative Technology",
    status: "In development",
    relation: "Internal Initiative",
    tagline: "Where storytelling meets intelligent filmmaking.",
    summary:
      "An AI-assisted production initiative combining modern AI tools, 3D environments, procedural workflows and traditional filmmaking craft.",
    description: [
      "TVASTRI AI Film Production Studio explores how modern AI tools, 3D environments, procedural workflows and traditional filmmaking techniques can come together to create cinematic experiences.",
      "The initiative goes beyond generating isolated AI images or clips. Its goal is a structured production workflow covering creative development, shot planning, visual generation, animation, editing, sound, rendering and quality control.",
      "It is a technology-led exploration of how independent productions can use automation and AI-assisted workflows to achieve controlled, consistent and repeatable results.",
    ],
    problem: [
      "Visual consistency across shots",
      "Character continuity",
      "Shot-to-shot storytelling",
      "Scene composition",
      "Asset management",
      "Editing and sound synchronisation",
      "Production quality control",
    ],
    built: [
      "AI-assisted creative development and prompt / shot management",
      "Cinematic scene generation",
      "3D production and rendering pipelines",
      "Video editing, compositing and automated media processing",
      "Sound design, voice generation and transcription workflows",
      "Automated quality-control and rendering checks",
    ],
    features: [
      { title: "Shot planning", description: "Structured shot lists and prompt libraries for every scene." },
      { title: "Visual generation", description: "AI-assisted scene and asset generation with continuity controls." },
      { title: "3D & animation", description: "Blender, OpenToonz and Godot for environments and motion." },
      { title: "Edit & render", description: "FFmpeg and Remotion pipelines for editing and composition." },
      { title: "Voice & sound", description: "Voice generation and transcription built into the workflow." },
      { title: "Automated QC", description: "Technical checks on frames, timing and output before delivery." },
    ],
    tech: [
      { group: "AI production", items: ["Runway", "ComfyUI"] },
      { group: "3D & animation", items: ["Blender", "OpenToonz", "Godot"] },
      { group: "Edit & render", items: ["FFmpeg", "Remotion"] },
      { group: "Voice", items: ["Kokoro", "Whisper"] },
    ],
    facts: [
      { label: "Status", value: "In development" },
      { label: "Type", value: "Internal initiative" },
      { label: "First production", value: "THE LAST LOCATION" },
    ],
    industries: ["media-entertainment"],
    visual: "studio",
  },
  {
    slug: "the-last-location",
    kind: "work",
    name: "THE LAST LOCATION",
    category: "Telugu Film · AI-Assisted Production",
    status: "In development",
    relation: "Studio Production",
    tagline: "Some places hold secrets that refuse to stay buried.",
    summary: "A Telugu mystery-thriller developed with an atmosphere-driven visual language and an AI-assisted production pipeline.",
    description: [
      "THE LAST LOCATION is a Telugu mystery-thriller film project with a cinematic, atmosphere-driven visual language.",
      "The project explores suspense, mystery and location-driven storytelling, and uses AI-assisted filmmaking techniques to create cinematic sequences.",
      "Its trailer was planned as a structured production: a fixed shot list, exact runtime and frame rate, and a pipeline that brings together AI-generated visuals, Blender rendering, editing, voice workflows and automated quality control.",
    ],
    problem: [
      "Achieving a consistent cinematic look across AI-generated shots",
      "Keeping characters and locations continuous from shot to shot",
      "Hitting an exact runtime and frame count",
      "Verifying technical quality before delivery",
    ],
    built: [
      "A 44-shot trailer plan at an exact 120 seconds, 24 fps",
      "Prompt files for every shot, organised for continuity",
      "Blender rendering and FFmpeg post-production",
      "Voice workflows and automated technical QC",
    ],
    features: [
      { title: "44 planned shots", description: "A structured shot list driving the whole trailer." },
      { title: "120 s at 24 fps", description: "2,880 target frames, timed exactly." },
      { title: "Blender rendering", description: "3D rendering integrated with AI-generated visuals." },
      { title: "Automated QC", description: "Technical review passed all 16 checks." },
    ],
    tech: [
      { group: "Production", items: ["Runway", "ComfyUI", "Blender"] },
      { group: "Post", items: ["FFmpeg", "Kokoro", "Whisper"] },
    ],
    facts: [
      { label: "Format", value: "Telugu mystery-thriller" },
      { label: "Trailer", value: "44 shots · 120 s · 24 fps" },
      { label: "Studio", value: "TVASTRI AI Film Production Studio" },
    ],
    industries: ["media-entertainment"],
    visual: "film",
    note: "Production specifications, not audience or commercial figures. Release date to be announced.",
  },
  {
    slug: "arudhra-realty",
    kind: "work",
    name: "Arudhra Realty",
    category: "Real Estate · Digital Experience",
    status: "In development",
    relation: "Client Project",
    tagline: "A more immersive way to discover property.",
    summary:
      "A premium real-estate web experience combining architectural storytelling, structured project information and interactive 360° virtual tours.",
    description: [
      "Arudhra Realty is a client project: TVASTRI is designing and engineering a premium digital experience for Arudhra Realty, a property development business.",
      "It takes a modern approach to property discovery, combining architectural storytelling, premium visual design, project information and immersive virtual experiences.",
      "The experience helps prospective buyers and investors understand a property through rich imagery, structured project information and interactive virtual tours.",
    ],
    problem: [
      "Static photographs and generic layouts",
      "Hard-to-understand spatial layouts",
      "Limited visual context for buyers",
      "No way to explore a property before visiting",
      "Enquiries disconnected from discovery",
    ],
    built: [
      "A premium homepage and property storytelling",
      "Project detail pages with responsive galleries",
      "Interactive 360° virtual tours: four aerial viewpoints and four interior rooms",
      "Media upload and classification workflows",
      "Enquiry capture with an audit trail",
      "Browser end-to-end tests",
    ],
    features: [
      { title: "360° virtual tours", description: "Aerial and interior panoramas powered by Photo Sphere Viewer." },
      { title: "Property storytelling", description: "Architectural narrative with premium visual design." },
      { title: "Project pages", description: "Structured project information and galleries." },
      { title: "Enquiry workflow", description: "Enquiry capture connected to property discovery." },
      { title: "Admin demo", description: "Protected content management with validated uploads." },
      { title: "Tested end to end", description: "Vitest unit tests and Playwright browser tests." },
    ],
    tech: [
      { group: "Web", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
      { group: "Experience", items: ["Photo Sphere Viewer"] },
      { group: "Testing", items: ["Vitest", "Playwright"] },
    ],
    facts: [
      { label: "Engagement", value: "Client project" },
      { label: "Virtual tours", value: "4 aerial · 4 interior" },
      { label: "Platform", value: "Web" },
    ],
    industries: ["real-estate"],
    visual: "realty",
  },
  {
    slug: "mockingbird-entertainments",
    kind: "work",
    name: "Mockingbird Entertainments",
    category: "Film Production · Website",
    status: "In development",
    relation: "Client Project",
    tagline: "A cinematic web home for a film production house.",
    summary:
      "TVASTRI is designing and building the website for Mockingbird Entertainments, a film production house: productions, services, people, journal and enquiries in one cinematic experience.",
    description: [
      "Mockingbird Entertainments is a film production house and a TVASTRI client. TVASTRI is designing and engineering its website, the place where the studio presents its productions, capabilities and people.",
      "The experience is built to feel like cinema rather than a brochure: a full-bleed hero with room for a showreel, a productions showcase that spans feature films, shorts, documentaries, commercials and music videos, and a journal for announcements and production updates.",
      "The platform is ready for the studio's approved story, productions and team, which are being finalised with Mockingbird before launch.",
    ],
    problem: [
      "A production house is judged on its work, so the website has to show films first",
      "Very different formats, from features to commercials, need one coherent showcase",
      "News, releases and production updates need a regular home",
      "Enquiries from collaborators and brands need a clear path",
    ],
    built: [
      "A cinematic homepage with a full-bleed hero and a showreel slot",
      "A productions showcase covering feature films, shorts, documentaries, commercials and music videos",
      "Journal for announcements and production updates",
      "About, services and team pages",
      "A 'start a project' enquiry flow and contact page",
      "Responsive layout for phones, tablets and desktops",
    ],
    features: [
      { title: "Productions showcase", description: "Feature films, shorts, documentaries, commercials and music videos in one browsable reel." },
      { title: "Showreel-ready hero", description: "A full-bleed cinematic opening built around the studio's showreel." },
      { title: "Journal", description: "Announcements and production updates, each with its own page." },
      { title: "Services & team", description: "What the studio makes and the people who make it." },
      { title: "Start a project", description: "A clear enquiry path for collaborators, brands and artists." },
      { title: "Cinematic design system", description: "Dark, gold-accented visual language with bold display typography." },
    ],
    tech: [
      { group: "Web", items: ["Next.js", "React", "TypeScript"] },
      { group: "Design", items: ["Responsive layout", "Cinematic design system"] },
    ],
    facts: [
      { label: "Engagement", value: "Client project" },
      { label: "Platform", value: "Web" },
      { label: "Status", value: "Content being finalised" },
    ],
    links: [{ label: "Visit the website", href: "https://mockingbird.tvastriinnovations.com" }],
    industries: ["media-entertainment"],
    visual: "mockingbird",
    note: "The studio's productions, team and brand copy are being finalised with Mockingbird before launch.",
  },
];

export const projectHref = (p: Project) => (p.kind === "product" ? `/products/${p.slug}` : `/case-studies/${p.slug}`);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */
export type Industry = { slug: string; title: string; focus: string; description: string; areas: string[] };

export const industryList: Industry[] = [
  {
    slug: "automotive",
    title: "Automotive & Mobility",
    focus: "Primary industry",
    description: "Software for workshops and service centres that makes vehicle servicing transparent from booking to delivery.",
    areas: ["Workshop management", "Vehicle service workflows", "Digital inspections", "Customer communication"],
  },
  {
    slug: "real-estate",
    title: "Real Estate & Property",
    focus: "Digital experiences",
    description: "Property discovery that lets buyers understand a space before they visit.",
    areas: ["Immersive 360° tours", "Project presentation", "Enquiry capture", "Content management"],
  },
  {
    slug: "media-entertainment",
    title: "Media & Entertainment",
    focus: "Emerging focus",
    description: "AI-assisted creative production that brings structure and repeatability to cinematic work.",
    areas: ["AI-assisted production", "3D workflows", "Video processing", "Visual storytelling"],
  },
  {
    slug: "enterprise-technology",
    title: "Technology & Enterprise Software",
    focus: "Core capability",
    description: "Custom applications, backend systems and integrations engineered to last.",
    areas: ["Custom applications", "Backend systems", "Integrations", "Cloud infrastructure"],
  },
];

/** Kept for the nav / search (same shape as before). */
export const industries: NavChild[] = industryList.map((i) => ({ label: i.title, href: `/industries#${i.slug}`, description: i.description }));

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export const navigation: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    children: projects.map((p) => ({ label: p.name, href: projectHref(p), description: p.tagline })),
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: solutions.map((s) => ({
      label: s.title,
      href: `/solutions/${s.slug}`,
      description: s.description,
    })),
  },
  { label: "Industries", href: "/industries", children: industries },
  { label: "Work", href: "/case-studies" },
  { label: "About", href: "/about" },
];

export const navCta = { label: "Let's Talk", href: "/contact" } as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: "TVASTRI Innovations · Hyderabad",
  headline: ["Technology", "built with"],
  headlineAccent: "precision.",
  copy: "We engineer digital products, intelligent platforms and immersive experiences that turn complex challenges into meaningful solutions.",
  primaryCta: { label: "Explore Our Work", href: "/products" },
  secondaryCta: { label: "Talk to Our Team", href: "/contact" },
  /** Real, current facts only — no invented numbers. */
  highlights: [
    { value: "GarageST", label: "Live on the App Store & Google Play" },
    { value: "AI Studio", label: "Film production, in development" },
    { value: "Hyderabad", label: "Telangana, India" },
  ],
  /** Floating labels around the 3D system. Keep configurable; only list real offerings. */
  labels: [
    { key: "ai", title: "AI", caption: "Intelligent Production", position: "top-left" },
    { key: "cloud", title: "Cloud", caption: "Dependable Infrastructure", position: "top-right" },
    { key: "data", title: "Data", caption: "Clear Operations", position: "mid-right" },
    { key: "software", title: "Software", caption: "Products & Platforms", position: "bottom-left" },
    { key: "automation", title: "Automation", caption: "Smarter Workflows", position: "bottom-right" },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Ecosystem / logos                                                   */
/* ------------------------------------------------------------------ */
export type LogoItem = { name: string; icon?: string };

/* ------------------------------------------------------------------ */
/* Approach                                                            */
/* ------------------------------------------------------------------ */
export const approach = {
  eyebrow: "Who We Are",
  headline: "Complexity in.",
  headlineAccent: "Clarity out.",
  copy: "TVASTRI is a technology company that conceives, designs, engineers and operates digital products. We simplify complex business and technology challenges through structured thinking, modern engineering and practical execution.",
  cta: { label: "About TVASTRI", href: "/about" },
  stages: ["Chaos", "Transformation", "Structure"],
  leftLabel: "Complex Challenges",
  rightLabel: "Working Products",
} as const;

export const solutionsSection = {
  eyebrow: "What We Engineer",
  headline: "Capabilities proven in our own products.",
  cta: { label: "Explore All Solutions", href: "/solutions" },
} as const;

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */
export type ProcessIcon = "discover" | "design" | "engineer" | "deploy" | "evolve";

export const process = {
  eyebrow: "Our Process",
  headline: "From Idea to Infrastructure.",
  copy: "The same structured approach we use to build our own products, applied to every engagement.",
  steps: [
    { number: "01", title: "Discover", description: "Map the real workflow, users and constraints before writing code.", icon: "discover" },
    { number: "02", title: "Design", description: "Choose the architecture, data model and experience that fit.", icon: "design" },
    { number: "03", title: "Engineer", description: "Build in small, tested increments with automated test coverage.", icon: "engineer" },
    { number: "04", title: "Deploy", description: "Ship to stores, cloud and the web with minimal disruption.", icon: "deploy" },
    { number: "05", title: "Evolve", description: "Measure, refine and keep the system healthy as it grows.", icon: "evolve" },
  ] satisfies { number: string; title: string; description: string; icon: ProcessIcon }[],
};

export const workSection = {
  eyebrow: "Products & Ventures",
  headline: ["What we build,", "own and operate."],
  intro: "Discover the products, platforms and creative ventures we're building to solve real-world challenges through technology.",
  builtBy: "Conceived, designed and engineered by TVASTRI Innovations.",
  workIntro: "A look at the ideas we've explored, the solutions we've engineered and the work we're continuing to build.",
  cta: { label: "View All Work", href: "/case-studies" },
} as const;

/* ------------------------------------------------------------------ */
/* Engineering in practice (counts derived from real data only)         */
/* ------------------------------------------------------------------ */
export const metrics = {
  headline: ["Engineering", "in Practice"],
  copy: "Every figure here is something you can open and see on this site.",
  items: [
    { value: 12, suffix: "", label: "Steps in GarageST's service journey" },
    { value: projects.length, suffix: "", label: "Products & projects in motion" },
    { value: solutions.length, suffix: "", label: "Engineering capabilities" },
    { value: industryList.length, suffix: "", label: "Industries we build for" },
  ],
};

/* ------------------------------------------------------------------ */
/* Technology stack — technologies used in our own work                 */
/* ------------------------------------------------------------------ */
export const techStack = {
  eyebrow: "Technology Stack",
  headline: "Built with what we actually ship.",
  copy: "Technologies used in GarageST, our studio pipeline and our web platforms. No partner logos, just the tools in production.",
  items: [
    { name: "Java", icon: "siOpenjdk" },
    { name: "Spring Boot", icon: "siSpringboot" },
    { name: "Flutter", icon: "siFlutter" },
    { name: "React", icon: "siReact" },
    { name: "Next.js", icon: "siNextdotjs" },
    { name: "PostgreSQL", icon: "siPostgresql" },
    { name: "Docker", icon: "siDocker" },
    { name: "Kubernetes", icon: "siKubernetes" },
    { name: "Firebase", icon: "siFirebase" },
    { name: "Blender", icon: "siBlender" },
  ] satisfies LogoItem[],
};

/* ------------------------------------------------------------------ */
/* Principles (from the brand guide)                                    */
/* ------------------------------------------------------------------ */
export const principles = {
  eyebrow: "Why TVASTRI",
  headline: "Built on Four Core Principles.",
  items: [
    { key: "precision", title: "Precision", lines: ["Clean geometry.", "Disciplined execution."] },
    { key: "modern", title: "Modern", lines: ["Digital-first.", "Simple and current."] },
    { key: "confident", title: "Confident", lines: ["Strong engineering.", "Clear decisions."] },
    { key: "innovative", title: "Innovative", lines: ["Technology-forward.", "Practical innovation."] },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */
export const finalCta = {
  eyebrow: "Let's Build Something Meaningful",
  headline: ["Have a complex", "problem to solve?"],
  copy: "Every meaningful solution begins with a conversation.",
  cta: { label: "Start a Conversation", href: "/contact" },
  rail: ["Ideas", "Technology", "People", "Progress"],
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export const footer = {
  columns: [
    {
      title: "Products",
      links: projects.map((p) => ({ label: p.name.replace("TVASTRI ", ""), href: projectHref(p) })),
    },
    {
      title: "Solutions",
      links: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Work", href: "/case-studies" },
        { label: "Industries", href: "/industries" },
        { label: "Careers", href: "/careers" },
        { label: "Insights", href: "/insights" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  newsletter: { title: "Stay Updated", copy: "Product updates and engineering notes from TVASTRI." },
  /** CONFIRM — add official profile URLs here; the footer hides this row while it is empty. */
  social: [] as { label: string; href: string; icon: string }[],
  contactEmail: company.contact.email,
  newsletterEmail: company.contact.infoEmail,
};

/** Flat list used by the search dialog. */
export const searchIndex: NavChild[] = [
  ...projects.map((p) => ({ label: p.name, href: projectHref(p), description: p.category })),
  ...solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}`, description: s.description })),
  ...industryList.map((i) => ({ label: i.title, href: `/industries#${i.slug}`, description: "Industry" })),
  { label: "About", href: "/about" },
  { label: "Work", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
