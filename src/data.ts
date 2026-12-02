export type IconName = string;

export type Service = {
  slug: string;
  index: string;
  icon: IconName;
  title: string;
  kicker: string;
  description: string;
  capabilities: { icon: IconName; title: string; text: string }[];
  stack: string[];
  metric: { value: string; label: string };
};

export type CaseStudy = {
  slug: string;
  client: string;
  category: "Software Development" | "Cloud Strategy" | "Digital Marketing";
  title: string;
  summary: string;
  image: string;
  icon: IconName;
  year: string;
  service: string;
  duration: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
};

export type Job = {
  slug: string;
  title: string;
  department: "Engineering" | "Internships" | "Marketing & Growth" | "Business";
  track: string;
  type: string;
  location: string;
  experience: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  compensation: string;
  openings: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  sections: { heading: string; body: string[] }[];
};

export type Diary = {
  slug: string;
  icon: IconName;
  tag: string;
  quote: string;
  excerpt: string;
  author: string;
  role: string;
  date: string;
  readTime: string;
  body: string[];
};

export const clients = [
  "Marketing Addict",
  "Evento",
  "Urban Wardrobe",
  "Cloudy Tales",
  "EContentPrep",
  "Sofiasa",
  "Wild Basil",
  "Pragya Healths",
  "WizHealth",
  "EliteVogue",
  "TrendMart",
  "CarePlus Health",
];

export const heroTicker = [
  "AI automation.",
  "custom software.",
  "cloud architecture.",
  "digital growth.",
];

export const ecosystem = [
  {
    icon: "settings_suggest",
    label: "Custom IT infrastructure",
    title: "Engineering foundations",
    text: "Specialized software architecture and secure cloud foundations. We engineer scalable growth engines designed to accelerate technical maturity.",
    tags: ["AI automation", "Software Dev", "Cloud Systems", "Technical SEO"],
    href: "/services",
  },
  {
    icon: "inventory_2",
    label: "Proprietary SaaS suite",
    title: "Products with purpose",
    text: "Bespoke digital ecosystems engineered for specific market challenges and organizational excellence.",
    tags: ["Cynbit Studio", "Revio", "TenantEase"],
    href: "/products",
  },
  {
    icon: "volunteer_activism",
    label: "Human-centric impact",
    title: "Beyond the codebase",
    text: "Through our partnership with Manav Seva Trust, we provide Computer and IT teaching to rural areas and government schools, bridging the digital divide.",
    tags: ["BitElevate", "Manav Seva", "Digital literacy"],
    href: "/impact",
  },
];

export const edge = [
  { icon: "bolt", title: "Startup speed", text: "Rapid execution without bureaucracy. Ship in weeks, not quarters." },
  { icon: "psychology", title: "AI-first thinking", text: "Every system is designed with automation as the default layer." },
  { icon: "terminal", title: "End-to-end dev", text: "Full ownership from architectural blueprint to production deploy." },
  { icon: "trending_up", title: "ROI engineering", text: "We build for measurable business outcomes, not vanity features." },
];

export const domains = [
  {
    icon: "analytics",
    title: "Software engineering",
    text: "Secure full-stack development and cloud migration foundations for modern product teams.",
    points: ["Next.js & React", "Node & FastAPI", "PostgreSQL"],
    href: "/services",
  },
  {
    icon: "campaign",
    title: "Digital marketing & SEO",
    text: "Data-driven ROI engines merging technical SEO with creative precision.",
    points: ["Technical SEO", "Performance ads", "CRM automation"],
    href: "/services",
  },
  {
    icon: "psychology",
    title: "AI automation",
    text: "Custom LLMs and autonomous agents designed for cognitive operations.",
    points: ["Autonomous agents", "LLM pipelines", "Voice AI"],
    href: "/services",
  },
  {
    icon: "cloud_done",
    title: "Cloud infrastructure",
    text: "Zero-trust deployment across AWS and Azure for global business scale.",
    points: ["AWS & Azure", "Zero-trust", "Observability"],
    href: "/services",
  },
];

export const bigStats = [
  { value: "98", suffix: "%", label: "Client retention" },
  { value: "24", suffix: "/7", label: "Engineering support" },
  { value: "3", suffix: "x", label: "Average ROI uplift" },
  { value: "6", suffix: "+", label: "Global markets" },
];

export const process = [
  {
    num: "01",
    title: "Discovery & audit",
    icon: "travel_explore",
    text: "We deep-dive into your existing workflows and technical debt to identify invisible friction points before a single line of code is written.",
    deliverable: "Technical audit + opportunity map",
    duration: "Week 1",
  },
  {
    num: "02",
    title: "Strategy & blueprinting",
    icon: "route",
    text: "A custom architectural roadmap mapping the logic, AI integration, and scalability modules your business actually needs.",
    deliverable: "System blueprint + success metrics",
    duration: "Week 1–2",
  },
  {
    num: "03",
    title: "High-fidelity design",
    icon: "draw",
    text: "Cinematic, user-centric systems designed to turn complex technical logic into seamless human experiences.",
    deliverable: "Clickable prototype + design system",
    duration: "Week 2–4",
  },
  {
    num: "04",
    title: "Technical implementation",
    icon: "terminal",
    text: "Deployment of robust technical engines and clean, resilient codebases built for enterprise stability.",
    deliverable: "Production build + CI/CD",
    duration: "Week 4–10",
  },
  {
    num: "05",
    title: "Quality & integrity check",
    icon: "verified_user",
    text: "Rigorous stress-testing and security audits to ensure your ecosystem is production-ready under real load.",
    deliverable: "Security + performance report",
    duration: "Week 10–11",
  },
  {
    num: "06",
    title: "Deployment & evolution",
    icon: "rocket_launch",
    text: "Live launch followed by ROI-driven optimization and proactive system scaling as your audience grows.",
    deliverable: "Launch + 90-day optimization",
    duration: "Ongoing",
  },
];

export const testimonials = [
  {
    metric: "+40% Growth",
    quote:
      "Cynbit transformed our technical infrastructure, resulting in a 40% increase in organic leads. Their approach is revolutionary.",
    icon: "campaign",
    name: "Marketing Addict",
    type: "Strategic Partner",
  },
  {
    metric: "50k+ Users",
    quote:
      "The AI automation handled 50k+ users without a single flicker of latency. True engineering rigor.",
    icon: "event",
    name: "Evento",
    type: "Enterprise SaaS",
  },
  {
    metric: "99.9% Uptime",
    quote:
      "Cynbit's cloud architecture gave us the global stability we needed to expand our digital footprint rapidly.",
    icon: "shopping_bag",
    name: "Urban Wardrobe",
    type: "Global Retail",
  },
  {
    metric: "100% Success",
    quote:
      "From the first blueprint to final deployment, the Cynbit team acted as true architects of our story.",
    icon: "cloud",
    name: "Cloudy Tales",
    type: "Creative Studio",
  },
];

export const services: Service[] = [
  {
    slug: "ai-automation",
    index: "01",
    icon: "psychology",
    title: "AI automation suite",
    kicker: "Autonomous AI agents & cognitive automation",
    description:
      "Beyond basic chatbots. We build autonomous AI agents and cognitive automation systems that transform business operations through intelligent execution.",
    capabilities: [
      { icon: "psychology_alt", title: "Autonomous agents", text: "Smart AI assistants that manage leads, research and coordination." },
      { icon: "neurology", title: "LLM automation", text: "Automate manual data entry and document handling with AI." },
      { icon: "settings_voice", title: "AI voice agents", text: "Advanced voice-driven AI for seamless human-machine communication." },
      { icon: "settings_suggest", title: "AI stack integration", text: "Embedding elite intelligence into your existing SaaS stack." },
    ],
    stack: ["OpenAI", "LangGraph", "Pinecone", "FastAPI", "pgvector", "Twilio"],
    metric: { value: "70%", label: "Manual work removed" },
  },
  {
    slug: "software-development",
    index: "02",
    icon: "terminal",
    title: "Custom IT services",
    kicker: "Scalable software development & cloud solutions",
    description:
      "High-performance software engineering meeting enterprise standards. We build the resilient cloud infrastructure that powers modern digital growth.",
    capabilities: [
      { icon: "terminal", title: "Full-stack dev", text: "Scalable web & mobile platforms built with modern rigor." },
      { icon: "hub", title: "Backend systems", text: "Secure design optimized for 99.9% uptime and zero friction." },
      { icon: "cloud_done", title: "Cloud infrastructure", text: "Deployment across AWS and Azure with zero-trust security." },
      { icon: "data_thresholding", title: "Legacy migration", text: "Modernizing monoliths into agile, distributed systems." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    metric: { value: "99.9%", label: "Production uptime" },
  },
  {
    slug: "digital-marketing",
    index: "03",
    icon: "campaign",
    title: "Digital marketing",
    kicker: "Data-driven marketing & technical SEO engineering",
    description:
      "Performance-led strategies that merge technical SEO with high-impact creative to dominate search rankings and scale ROI.",
    capabilities: [
      { icon: "campaign", title: "Performance ads", text: "Strategic Google & Meta Ads focused on ROI and lead gen." },
      { icon: "search_insights", title: "Technical SEO", text: "Infrastructure optimization to ensure your platform dominates." },
      { icon: "rebase_edit", title: "CRM automation", text: "Engines that nurture leads into loyal advocates automatically." },
      { icon: "filter_alt", title: "Funnel optimization", text: "High-conversion landing pages driven by user behavior." },
    ],
    stack: ["GA4", "Ahrefs", "Meta Ads", "HubSpot", "Semrush", "Looker"],
    metric: { value: "3.4x", label: "Average pipeline lift" },
  },
  {
    slug: "cloud-infrastructure",
    index: "04",
    icon: "cloud_done",
    title: "Cloud & platform ops",
    kicker: "Zero-trust architecture for global scale",
    description:
      "Architecting the infrastructure layer that keeps modern products fast, observable and secure across multi-region deployments.",
    capabilities: [
      { icon: "cloud", title: "Cloud migration", text: "Move critical workloads to AWS or Azure with zero downtime." },
      { icon: "security", title: "Security hardening", text: "Zero-trust access, secrets management and audit trails." },
      { icon: "monitoring", title: "Observability", text: "End-to-end tracing, alerting and cost dashboards." },
      { icon: "deployed_code", title: "Platform engineering", text: "Golden paths, IaC and CI/CD that developers love." },
    ],
    stack: ["AWS", "Azure", "Terraform", "Kubernetes", "Grafana", "Vercel"],
    metric: { value: "42%", label: "Infrastructure cost saved" },
  },
];

export const techStack = [
  { group: "Languages", items: ["TypeScript", "Python", "Go", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "React Native"] },
  { group: "Backend", items: ["Node.js", "FastAPI", "PostgreSQL", "Redis"] },
  { group: "AI / Data", items: ["OpenAI", "LangChain", "Pinecone", "PyTorch"] },
  { group: "Cloud / DevOps", items: ["AWS", "Azure", "Docker", "Terraform"] },
];

export const products = [
  {
    id: "cynbit-studio",
    name: "Cynbit Studio",
    icon: "school",
    tag: "Flagship edtech",
    headline: "The AI-powered career growth lab",
    intro: "Not just another coding platform.",
    body: "Cynbit Studio helps students and developers move from learning to employability through adaptive coding paths, AI-evaluated missions, and institutional-grade career tools.",
    cta: "Start building legacy",
    accent: "#006067",
    metrics: [
      { value: "12k+", label: "Learners onboarded" },
      { value: "40+", label: "Adaptive missions" },
      { value: "94%", label: "Completion rate" },
    ],
    groups: [
      {
        title: "The skill engine",
        subtitle: "Adaptive learning & AI evaluation",
        text: "Every user gets a personalized journey. Identify your level with a placement assessment, follow structured paths, and receive real-time AI feedback on your code quality.",
        items: [
          { icon: "analytics", title: "Placement assessment", text: "Skip what you already know." },
          { icon: "terminal", title: "AI coding missions", text: "Adaptive real-world challenges." },
          { icon: "verified_user", title: "AI code evaluation", text: "Quality feedback in seconds." },
          { icon: "support_agent", title: "AI mentor support", text: "Hints and guided reasoning." },
        ],
      },
      {
        title: "Built for employability",
        subtitle: "Career prep ecosystem",
        text: "Turn practice into proof. Generate interview-ready material from the work you have actually shipped.",
        items: [
          { icon: "video_chat", title: "AI mock interviews", text: "Role-specific technical rounds." },
          { icon: "description", title: "AI resume engine", text: "Achievements translated into impact." },
          { icon: "troubleshoot", title: "Job matcher analysis", text: "Fit scoring against live roles." },
          { icon: "badge", title: "Legacy profiles", text: "One verified skill identity." },
        ],
      },
    ],
    usps: [
      "One platform ecosystem connecting learning, proof of skill and career documents.",
      "Adaptive skill journeys personalised from a placement test on day one.",
      "Verified certificates with public credential links recruiters can check.",
    ],
  },
  {
    id: "tenantease",
    name: "TenantEase",
    icon: "apartment",
    tag: "Flagship SaaS",
    headline: "Property operations, finally in one place",
    intro: "Multi-tenant real estate, without the spreadsheet chaos.",
    body: "TenantEase unifies leasing, maintenance, accounting and communication for property managers running portfolios across multiple buildings and owners.",
    cta: "Book a product walkthrough",
    accent: "#12629d",
    metrics: [
      { value: "6,800+", label: "Units managed" },
      { value: "31%", label: "Fewer missed tickets" },
      { value: "9 hrs", label: "Saved weekly per manager" },
    ],
    groups: [
      {
        title: "Portfolio control",
        subtitle: "Owner, building and unit hierarchy",
        text: "Model any portfolio structure with isolation between owners, granular permissions and a consolidated financial view.",
        items: [
          { icon: "domain", title: "Multi-property hierarchy", text: "Owners, buildings, floors, units." },
          { icon: "receipt_long", title: "Rent & ledger automation", text: "Invoices, late fees and payouts." },
          { icon: "groups", title: "Role-based access", text: "Owner, manager, tenant and vendor." },
          { icon: "insights", title: "Portfolio analytics", text: "Yield and occupancy at a glance." },
        ],
      },
      {
        title: "Tenant experience",
        subtitle: "A branded portal for every resident",
        text: "Residents raise a ticket, pay rent, download documents and track resolution without calling the front desk.",
        items: [
          { icon: "handyman", title: "Maintenance tickets", text: "SLA timers and vendor routing." },
          { icon: "payments", title: "Online payments", text: "Cards, UPI and auto receipts." },
          { icon: "chat", title: "Announcements", text: "Targeted resident communication." },
          { icon: "description", title: "Document vault", text: "Leases and compliance, searchable." },
        ],
      },
    ],
    usps: [
      "True multi-tenant architecture with owner-level data isolation.",
      "Automated ledger, late-fee and payout workflows built for Indian real estate.",
      "Tenant self-service portal reduces inbound operations load dramatically.",
    ],
  },
  {
    id: "revio",
    name: "Revio",
    icon: "auto_awesome",
    tag: "Flagship reputation AI",
    headline: "Your reputation engine, operating autonomously",
    intro: "Turn every customer interaction into compounding trust.",
    body: "Revio listens across review platforms, drafts on-brand responses, and surfaces product friction before it becomes churn. AI review intelligence for teams that care about experience.",
    cta: "Get a reputation audit",
    accent: "#774e00",
    metrics: [
      { value: "4.8★", label: "Average rating after 90 days" },
      { value: "3.2x", label: "More review volume" },
      { value: "12 min", label: "Average response time" },
    ],
    groups: [
      {
        title: "Listen everywhere",
        subtitle: "Unified review intelligence",
        text: "Bring Google, app stores, social and support mentions into a single prioritised stream with sentiment scoring.",
        items: [
          { icon: "reviews", title: "Omnichannel inbox", text: "Google, social and app stores." },
          { icon: "sentiment_satisfied", title: "Sentiment AI", text: "Theme and emotion detection." },
          { icon: "notifications_active", title: "Smart alerts", text: "Escalate only what matters." },
          { icon: "insights", title: "Reputation score", text: "Benchmark by location and team." },
        ],
      },
      {
        title: "Act intelligently",
        subtitle: "AI responses & recovery",
        text: "Approve brand-safe drafts in one click, route recovery tasks to owners, and track whether the customer actually came back.",
        items: [
          { icon: "edit_note", title: "Brand-safe replies", text: "Tone-controlled draft responses." },
          { icon: "route", title: "Recovery workflows", text: "Owner, deadline and escalation." },
          { icon: "auto_graph", title: "Growth insights", text: "Themes driving conversion." },
          { icon: "share", title: "Review generation", text: "Timed, compliant request flows." },
        ],
      },
    ],
    usps: [
      "One inbox for every public and private customer signal.",
      "Brand-trained drafting that keeps responses compliant and human.",
      "Closed-loop recovery tracking shows the revenue impact of service fixes.",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "wizhealth-ai-diagnostic",
    client: "WizHealth",
    category: "Software Development",
    title: "AI diagnostic triage: enhancing medical efficiency",
    summary: "A clinical triage assistant that reads symptoms, ranks urgency and hands doctors a clean, explainable summary.",
    image: "/images/case-studies/ai-automation.jpg",
    icon: "monitoring",
    year: "2025",
    service: "AI Agents · Healthcare",
    duration: "14 weeks",
    metrics: [
      { value: "99.99%", label: "Uptime" },
      { value: "62%", label: "Faster triage" },
      { value: "+140%", label: "Diagnostic throughput" },
    ],
    challenge:
      "WizHealth's clinicians were spending the first eight minutes of every consultation rebuilding patient context from unstructured intake notes. During peak hours, urgent cases queued behind routine ones.",
    solution:
      "We built an explainable triage layer on top of their existing EMR. Symptom intake is normalised into structured fields, a retrieval-augmented agent ranks urgency against clinical guidelines, and every recommendation shows the exact evidence used. A confidence threshold routes uncertain cases directly to a human.",
    results: [
      "Urgent cases surfaced 62% faster with zero missed red flags across a pilot of 4,200 consultations.",
      "Clinicians reclaimed an average of 11 minutes per patient by removing manual context assembly.",
      "Full audit trail for every AI suggestion, satisfying hospital compliance review.",
    ],
    stack: ["Next.js", "FastAPI", "pgvector", "OpenAI", "AWS", "PostgreSQL"],
  },
  {
    slug: "pragya-healths-remote-monitoring",
    client: "Pragya Healths",
    category: "Software Development",
    title: "IoT remote patient monitoring for rural health",
    summary: "Low-bandwidth vitals monitoring that keeps rural clinics connected even when the network drops.",
    image: "/images/case-studies/pragya-healths-remote-monitoring.jpg",
    icon: "monitor_heart",
    year: "2025",
    service: "IoT · Health Software",
    duration: "18 weeks",
    metrics: [
      { value: "38", label: "Clinics connected" },
      { value: "91%", label: "Escalations resolved" },
      { value: "0", label: "Data loss windows" },
    ],
    challenge:
      "Community health workers recorded vitals on paper. Referral escalation depended on phone calls, and intermittent connectivity made cloud-only tools unusable.",
    solution:
      "We engineered an offline-first mobile client with conflict-safe local storage, Bluetooth vitals ingestion and SMS fallback for escalation. A clinician dashboard ranks risk using trend analysis rather than single readings.",
    results: [
      "38 clinics onboarded without additional IT staff or stable broadband.",
      "Critical escalation time reduced from 19 hours to under 90 minutes.",
      "Vitals history now available at every referral hospital in the network.",
    ],
    stack: ["React Native", "Node.js", "MongoDB", "AWS IoT", "Twilio"],
  },
  {
    slug: "wild-basil-supply-chain",
    client: "Wild Basil",
    category: "Software Development",
    title: "Blockchain-lite transparency for sustainable food",
    summary: "Farm-to-shelf traceability that customers can actually scan and understand.",
    image: "/images/case-studies/wild-basil-supply-chain.jpg",
    icon: "eco",
    year: "2025",
    service: "Platform · Traceability",
    duration: "12 weeks",
    metrics: [
      { value: "100%", label: "Sourcing traceable" },
      { value: "2.4x", label: "Repeat purchase" },
      { value: "46%", label: "Fewer disputes" },
    ],
    challenge:
      "Wild Basil's sustainability claims were impossible to verify across a fragmented network of 120 farms, packers and distributors.",
    solution:
      "A cryptographically signed event ledger records every handoff from harvest to shelf. Consumer QR pages translate the ledger into a simple provenance story, while an operations console flags temperature or paperwork exceptions.",
    results: [
      "Every product batch traceable to a named farm and harvest date.",
      "Supplier disputes reduced by 46% through a shared immutable record.",
      "Consumer page engagement of 38%, with repeat purchase up 2.4x.",
    ],
    stack: ["Next.js", "PostgreSQL", "AWS Lambda", "Blockchain anchoring"],
  },
  {
    slug: "sofiasa-erp-modernization",
    client: "Sofiasa",
    category: "Software Development",
    title: "Modernising legacy ERP for the digital era",
    summary: "A staged migration from a 12-year-old monolith to a modular, API-first operations platform.",
    image: "/images/case-studies/sofiasa-erp-modernization.jpg",
    icon: "account_tree",
    year: "2024",
    service: "Enterprise Software",
    duration: "22 weeks",
    metrics: [
      { value: "0", label: "Downtime migration" },
      { value: "3.8x", label: "Report speed" },
      { value: "−42%", label: "Cloud cost" },
    ],
    challenge:
      "Sofiasa's ERP had grown into a single deployment that required weekend downtime for every change. Reporting took hours and new modules took months.",
    solution:
      "We mapped domain boundaries, extracted a typed API layer, and moved modules one at a time using a strangler pattern. A shared design system unified the operations UI while warehouse reporting moved to a columnar store.",
    results: [
      "Zero-downtime migration across 340 active users and 9 years of records.",
      "Monthly close reporting cut from 3.5 hours to 54 seconds.",
      "Infrastructure spend reduced 42% after workload consolidation.",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "Azure"],
  },
  {
    slug: "econtentprep-adaptive-learning",
    client: "EContentPrep",
    category: "Software Development",
    title: "AI-driven adaptive learning pathways for edtech",
    summary: "A learning engine that rebuilds the path after every answer, not once per course.",
    image: "/images/case-studies/econtentprep-adaptive-learning.jpg",
    icon: "school",
    year: "2025",
    service: "AI Learning Platform",
    duration: "16 weeks",
    metrics: [
      { value: "+58%", label: "Course completion" },
      { value: "22k", label: "Active learners" },
      { value: "4.7/5", label: "Learner rating" },
    ],
    challenge:
      "Static course tracks lost learners who arrived with uneven prior knowledge. Instructors had no visibility into where understanding actually broke.",
    solution:
      "We implemented a mastery model per concept, diagnostic checkpoints and an adaptive sequencer that injects remediation or acceleration. Instructor dashboards surface cohort-level misconceptions rather than raw scores.",
    results: [
      "Course completion up 58% in the first six months.",
      "Assessment scores improved 21% with the same faculty and content.",
      "Instructor prep time reduced through automated misconception summaries.",
    ],
    stack: ["Next.js", "Python", "PostgreSQL", "OpenAI", "Vercel"],
  },
  {
    slug: "cloudy-tales-collaboration",
    client: "Cloudy Tales",
    category: "Cloud Strategy",
    title: "Real-time collaborative engine for digital storytellers",
    summary: "Multiplayer writing with presence, comments and version history that never loses a word.",
    image: "/images/case-studies/cloudy-tales-collaboration.jpg",
    icon: "cloud",
    year: "2024",
    service: "Real-time Systems",
    duration: "10 weeks",
    metrics: [
      { value: "12k", label: "Concurrent editors" },
      { value: "68ms", label: "Sync latency" },
      { value: "99.98%", label: "Service uptime" },
    ],
    challenge:
      "Writers were emailing documents back and forth. Everything broke at the moment of collaboration, and version recovery was manual.",
    solution:
      "We built a CRDT-based editing core with a presence service, comment threads and snapshot history deployed on managed WebSocket infrastructure with regional failover.",
    results: [
      "12,000 concurrent editors supported during a launch event without degradation.",
      "Average keystroke sync of 68ms across three regions.",
      "Support tickets about lost work dropped to zero.",
    ],
    stack: ["React", "TypeScript", "WebSockets", "Redis", "AWS"],
  },
  {
    slug: "urban-wardrobe-ar-commerce",
    client: "Urban Wardrobe",
    category: "Software Development",
    title: "AR virtual try-on: redefining the fashion experience",
    summary: "Accurate garment previews that cut returns and increased conversion on mobile.",
    image: "/images/case-studies/urban-wardrobe-ar-commerce.jpg",
    icon: "checkroom",
    year: "2025",
    service: "Commerce · AR",
    duration: "15 weeks",
    metrics: [
      { value: "−31%", label: "Return rate" },
      { value: "+27%", label: "Conversion" },
      { value: "2.1s", label: "AR load time" },
    ],
    challenge:
      "Mobile shoppers could not judge drape or colour, driving a 34% return rate that erased thin retail margins.",
    solution:
      "We created a lightweight try-on pipeline: garments are captured once as layered meshes, then rendered on-device with progressive loading and graceful fallbacks for older phones.",
    results: [
      "Return rate reduced 31% across the two pilot collections.",
      "Conversion up 27% for shoppers who engaged the try-on experience.",
      "Average AR experience loaded in 2.1 seconds on mid-range devices.",
    ],
    stack: ["Next.js", "Three.js", "Shopify Hydrogen", "Cloudinary"],
  },
  {
    slug: "evento-ticketing-scalability",
    client: "Evento",
    category: "Software Development",
    title: "Scaling real-time ticketing for major entertainment",
    summary: "A ticket engine that survives 40,000 people hitting buy at the same second.",
    image: "/images/case-studies/evento-ticketing-scalability.jpg",
    icon: "event",
    year: "2025",
    service: "High-scale SaaS",
    duration: "17 weeks",
    metrics: [
      { value: "50k+", label: "Peak concurrent buyers" },
      { value: "99.99%", label: "Uptime" },
      { value: "0", label: "Double bookings" },
    ],
    challenge:
      "Flash sales caused lock contention and duplicate ticket sales. Fans abandoned, and finance teams reconciled manually for days.",
    solution:
      "We redesigned inventory around atomic reservation tokens, event-sourced payment state, and a queueing layer that degrades gracefully rather than dropping users.",
    results: [
      "50,000 concurrent buyers handled with zero double bookings.",
      "Checkout success improved from 71% to 96% during peak drops.",
      "Reconciliation reduced from 3 days to near real-time.",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "Event sourcing", "AWS"],
  },
  {
    slug: "marketing-addict-ai-optimization",
    client: "Marketing Addict",
    category: "Digital Marketing",
    title: "AI-powered campaign optimisation for global marketing",
    summary: "Evidence-driven budget allocation and creative testing across five markets.",
    image: "/images/case-studies/marketing-addict-ai-optimization.jpg",
    icon: "campaign",
    year: "2025",
    service: "Growth Engineering",
    duration: "Ongoing",
    metrics: [
      { value: "+40%", label: "Organic leads" },
      { value: "−28%", label: "Cost per lead" },
      { value: "5", label: "Markets live" },
    ],
    challenge:
      "Campaign decisions relied on weekly spreadsheet merges, so budget kept flowing into channels that had stopped working days earlier.",
    solution:
      "We connected ad, CRM and analytics data into a single model, automated anomaly alerts, and introduced a structured creative testing calendar with clean attribution.",
    results: [
      "Organic leads up 40% through a technical SEO and content refresh.",
      "Cost per qualified lead reduced 28% across paid channels.",
      "Weekly reporting automated, releasing 14 agency hours per week.",
    ],
    stack: ["GA4", "BigQuery", "Looker Studio", "Meta Ads", "Google Ads"],
  },
  {
    slug: "fashion-headless-commerce",
    client: "EliteVogue",
    category: "Software Development",
    title: "Next-gen headless commerce for global fashion",
    summary: "A composable storefront built for editorial storytelling and sub-second product pages.",
    image: "/images/case-studies/fashion-headless-commerce.jpg",
    icon: "styler",
    year: "2026",
    service: "Headless Commerce",
    duration: "13 weeks",
    metrics: [
      { value: "0.8s", label: "LCP" },
      { value: "+46%", label: "Mobile revenue" },
      { value: "14", label: "Markets launched" },
    ],
    challenge:
      "A theme-bound monolith made every editorial experiment a developer ticket and slowed the storefront to four seconds on mobile.",
    solution:
      "We separated catalogue, cart and CMS into composable services with edge rendering, image optimisation and a modular merchandising toolkit for the content team.",
    results: [
      "Mobile LCP improved to 0.8 seconds at the 75th percentile.",
      "Mobile revenue increased 46% in the first quarter.",
      "Fourteen markets launched from a shared component library.",
    ],
    stack: ["Next.js", "Shopify", "Contentful", "Vercel Edge", "Sanity"],
  },
  {
    slug: "retail-seo-growth",
    client: "TrendMart",
    category: "Digital Marketing",
    title: "Hyper-local SEO strategy yields record organic growth",
    summary: "Location intelligence turned 60 stores into 60 compounding acquisition engines.",
    image: "/images/case-studies/retail-seo-growth.jpg",
    icon: "storefront",
    year: "2025",
    service: "Local SEO & Content",
    duration: "9 months",
    metrics: [
      { value: "+212%", label: "Local organic traffic" },
      { value: "+89%", label: "Store direction clicks" },
      { value: "60", label: "Locations optimised" },
    ],
    challenge:
      "Corporate pages competed with each other for local intent, and store data was inconsistent across directories and maps.",
    solution:
      "We rebuilt location page architecture around real inventory and intent, corrected structured data at scale, and established a review and content operating rhythm per store.",
    results: [
      "Local organic sessions up 212% and direction requests up 89%.",
      "Store pages now own top-three map packs in 41 of 60 areas.",
      "A repeatable local content playbook adopted by the retail team.",
    ],
    stack: ["Technical SEO", "Google Business", "Schema.org", "GA4"],
  },
  {
    slug: "healthcare-cloud-migration",
    client: "CarePlus Health",
    category: "Cloud Strategy",
    title: "Migrating critical health data to the cloud with zero downtime",
    summary: "A compliant, encrypted cloud foundation for 2.4 million patient records.",
    image: "/images/case-studies/healthcare-cloud-migration.jpg",
    icon: "health_and_safety",
    year: "2026",
    service: "Cloud Migration",
    duration: "11 months",
    metrics: [
      { value: "2.4M", label: "Records migrated" },
      { value: "0", label: "Downtime hours" },
      { value: "38%", label: "Lower run cost" },
    ],
    challenge:
      "CarePlus ran patient-critical systems on ageing on-premise hardware with untested backups and no disaster recovery path.",
    solution:
      "We designed a multi-account landing zone with encryption, audit logging and hot standby, then migrated workloads in dependency-ordered waves with automated rollback and reconciliation.",
    results: [
      "2.4 million records migrated with zero clinical downtime.",
      "Disaster recovery objective reduced from days to 15 minutes.",
      "Annual infrastructure run cost reduced 38%.",
    ],
    stack: ["AWS", "Terraform", "Kubernetes", "PostgreSQL", "Vault"],
  },
  {
    slug: "fintech-payments-evolution",
    client: "PayGrid",
    category: "Cloud Strategy",
    title: "Revolutionising cross-border payment operations",
    summary: "Unified reconciliation for a fintech moving money across seven corridors.",
    image: "/images/case-studies/fintech-payments-evolution.jpg",
    icon: "currency_exchange",
    year: "2026",
    service: "Fintech Infrastructure",
    duration: "16 weeks",
    metrics: [
      { value: "7", label: "Payment corridors" },
      { value: "−73%", label: "Reconciliation time" },
      { value: "99.95%", label: "Settlement accuracy" },
    ],
    challenge:
      "PayGrid reconciled cross-border settlements manually across providers, spreading operations across four spreadsheets and delaying merchant payouts.",
    solution:
      "An event-driven ledger ingests provider webhooks, normalises currencies and fees, then matches expected against settled amounts with an exceptions workbench.",
    results: [
      "Reconciliation time cut 73% while moving to daily settlement cycles.",
      "Unmatched transactions isolated automatically for review.",
      "Full audit trail for every corridor and provider.",
    ],
    stack: ["Go", "Kafka", "PostgreSQL", "AWS", "Terraform"],
  },
];

export const team = [
  {
    name: "Mohak Saini",
    role: "Founder & CEO",
    photo: "/team/mohak.jpg",
    initials: "MS",
    bio: "Leading technical strategy and the systemic design of our core digital ecosystems.",
    focus: ["System architecture", "AI strategy", "Founder"],
    quote: "Design the system, then let the system compound.",
    linkedin: "https://www.linkedin.com/company/cynbit-in/",
  },
  {
    name: "Ashutosh Upadhyay",
    role: "Co-Founder",
    photo: "/team/ashutosh.jpg",
    initials: "AU",
    bio: "Ensuring intuitive architectures while maintaining rigorous technical integrity.",
    focus: ["Product engineering", "UX systems", "Quality"],
    quote: "Intuition and rigor are not opposites. They are a specification.",
    linkedin: "https://www.linkedin.com/company/cynbit-in/",
  },
  {
    name: "Dhawan Nama",
    role: "Co-Founder & CTO",
    photo: "/team/dhawan.jpg",
    initials: "DN",
    bio: "Scaling global footprints through strategic partnerships and ecosystem development.",
    focus: ["Cloud platform", "Partnerships", "Delivery"],
    quote: "An architecture earns trust under load, not in a slide deck.",
    linkedin: "https://www.linkedin.com/company/cynbit-in/",
  },
];

export const storyTimeline = [
  {
    year: "2021",
    title: "Architectural preparation",
    tag: "The prep",
    icon: "terminal",
    text: "Before the identity, there was the logic. We spent 2021 engineering the invisible: zero-trust modules and architectural blueprints that would eventually support a global ecosystem.",
    highlights: ["Zero-trust foundations", "Internal framework prototypes"],
  },
  {
    year: "2022",
    title: "Core crystallisation",
    tag: "Validation",
    icon: "verified",
    text: "We took our internal frameworks to the market. Partnering with enterprise visionaries, we validated that our architectural approach could solve real-world friction at scale.",
    highlights: ["99.9% uptime", "First enterprise partners"],
  },
  {
    year: "2023",
    title: "Approach finalised",
    tag: "The pivot",
    icon: "experiment",
    text: "The year of intense experimentation. We refined our proprietary AI engines and finalised the operational approach for our core suite. By the end of 2023, the blueprint for BitElevate and our SaaS products was production-ready.",
    highlights: ["BitElevate blueprint", "TenantEase architecture"],
  },
  {
    year: "2024",
    title: "Official adoption",
    tag: "Official arrival",
    icon: "rocket_launch",
    text: "Cynbit Technologies was officially launched, not as a start but as an arrival. It represents years of effort finally meeting its global identity. With the BitElevate initiative and TenantEase launched, we entered a phase of global innovation.",
    highlights: ["Cynbit incorporated", "AI agent practice launched"],
  },
  {
    year: "2026",
    title: "Global deepening",
    tag: "Today",
    icon: "public",
    text: "Six markets, a growing SaaS suite and a student community of thousands. The same principle holds: build the foundations, earn trust under load, and let outcomes compound.",
    highlights: ["6+ global markets", "1,000+ interns graduated"],
  },
];

export const values = [
  { icon: "shield_person", title: "Radical integrity", text: "We communicate risk early, document decisions and never hide a trade-off." },
  { icon: "verified_user", title: "Proven rigor", text: "A documented history of solving complex systemic challenges under real constraints." },
  { icon: "diversity_3", title: "Collaborative hub", text: "A decentralised team designed to ensure no single point of failure in thinking." },
  { icon: "lightbulb", title: "Optimistic realism", text: "Ambitious about outcome, honest about effort. Optimism without evidence is just marketing." },
];

export const impactPhases = [
  {
    version: "1.0",
    phase: "Phase one",
    title: "Build skills",
    subtitle: "Technical capability & career readiness",
    text: "Helping students become professionally capable and industry-ready through practical workshops, technical training, and genuine industry exposure.",
    items: [ { icon: "terminal", title: "Technical training", text: "Real repositories and production standards." },
      { icon: "work", title: "Career readiness", text: "Interviews, portfolios and verified credentials." },
      { icon: "school", title: "Practical learning", text: "Ship work, not just assignments." },
      { icon: "groups", title: "Industry exposure", text: "Mentors who work in the field." } ],
  },
  {
    version: "2.0",
    phase: "Phase two",
    title: "Build students",
    subtitle: "Holistic well-being & mental health",
    text: "Addressing the emotional side of student life: mental health, stress management, and academic pressure, to build confident and resilient future leaders.",
    items: [
      { icon: "psychology", title: "Mental wellness", text: "Safe, anonymous student diaries and support." },
      { icon: "favorite", title: "Emotional health", text: "Conversations that normalise asking for help." },
      { icon: "verified_user", title: "Safe ecosystem", text: "Anonymous by design and moderated with care." },
      { icon: "self_improvement", title: "Confidence", text: "Progress measured beyond marks." },
    ],
  },
];

export const paths = [
  { icon: "layers", title: "Full stack web development", category: "Engineering", text: "Production front end and API systems, from schema to deploy.", stack: ["Next.js", "TypeScript", "PostgreSQL"] },
  { icon: "campaign", title: "Digital marketing", category: "Growth", text: "Performance, lifecycle and technical search execution.", stack: ["GA4", "SEO", "Ads"] },
  { icon: "brush", title: "UI/UX design", category: "Design", text: "Research, interaction and scalable design systems.", stack: ["Figma", "Prototyping", "Tokens"] },
  { icon: "psychology", title: "Artificial intelligence", category: "AI & Data", text: "Adaptive neural frameworks and agentic systems.", stack: ["Python", "LLMs", "RAG"] },
  { icon: "model_training", title: "Machine learning", category: "AI & Data", text: "Training, evaluation and deployment of learning models.", stack: ["scikit-learn", "PyTorch", "MLOps"] },
  { icon: "monitoring", title: "Data science", category: "AI & Data", text: "Question framing, analysis and decision-grade reporting.", stack: ["Pandas", "SQL", "Viz"] },
  { icon: "analytics", title: "Data analytics", category: "AI & Data", text: "Product and business intelligence from raw event data.", stack: ["SQL", "dbt", "Looker"] },
  { icon: "infinity", title: "DevOps", category: "Cloud & Security", text: "Continuous integration and zero-friction delivery.", stack: ["Docker", "CI/CD", "IaC"] },
  { icon: "cloud", title: "Cloud computing", category: "Cloud & Security", text: "AWS, Azure and GCP architecture for real workloads.", stack: ["AWS", "Azure", "GCP"] },
  { icon: "security", title: "Cybersecurity", category: "Cloud & Security", text: "Threat modelling, secure defaults and hardening.", stack: ["OWASP", "Vault", "SOC"] },
  { icon: "link", title: "Blockchain development", category: "Emerging", text: "Ledger-backed transparency where it earns its place.", stack: ["Solidity", "EVM", "IPFS"] },
  { icon: "sensors", title: "Internet of things", category: "Emerging", text: "Connected edge sensors and offline-first telemetry.", stack: ["MQTT", "Edge", "Firmware"] },
  { icon: "share", title: "Social media management", category: "Growth", text: "Brand systems, content engines and community operations.", stack: ["Content", "Analytics", "Community"] },
  { icon: "hub", title: "Deep learning", category: "AI & Data", text: "Modern network architectures and applied research.", stack: ["PyTorch", "CUDA", "Transformers"] },
  { icon: "translate", title: "Natural language processing", category: "AI & Data", text: "LLM evaluation, prompt systems and retrieval.", stack: ["NLP", "RAG", "Evals"] },
  { icon: "query_stats", title: "Business analytics", category: "Growth", text: "Metrics architecture and operational decision support.", stack: ["Metrics", "SQL", "Ops"] },
];

export const bitelevateFeatures = [
  { icon: "home_work", title: "100% remote opportunity", text: "Work from your campus, hostel or home on structured async sprints." },
  { icon: "deployed_code", title: "Real GitHub repositories", text: "Clone a production lab and push real branches every day." },
  { icon: "rate_review", title: "Daily senior PR reviews", text: "Line-by-line feedback on architecture, tests and performance." },
  { icon: "schedule", title: "Flexible async hours", text: "Build around college while keeping a daily engineering habit." },
  { icon: "verified", title: "Verified credential", text: "Tamper-proof, scan-verifiable certificate accepted for credits." },
  { icon: "rocket_launch", title: "Direct PPO track", text: "Top performers fast-tracked to paid Cynbit engineering roles." },
];

export const labs = [
  { name: "Full Stack SaaS Lab", icon: "layers", repo: "bitelevate-fullstack-lab", project: "SprintPulse Project Management SaaS", text: "A real-world Kanban SaaS with drag-and-drop state machines, JWT auth, real-time updates and Docker deployment.", stack: ["Next.js 15", "React 19", "FastAPI", "PostgreSQL", "Docker"] },
  { name: "Python Backend Lab", icon: "terminal", repo: "bitelevate-python-lab", project: "Atlas Commerce API", text: "Design a typed, tested commerce API with background jobs, caching layers and observability.", stack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL"] },
  { name: "AI & Vector Intelligence Lab", icon: "psychology", repo: "bitelevate-ai-lab", project: "Research Copilot", text: "Build retrieval pipelines, evaluation harnesses and agent tools around a domain corpus.", stack: ["Python", "OpenAI", "LangGraph", "pgvector", "Next.js"] },
  { name: "Frontend Ops Dashboard Lab", icon: "dashboard", repo: "bitelevate-frontend-lab", project: "Pulse Analytics Console", text: "Ship a dense, accessible analytics console with virtualization and theme tokens.", stack: ["React", "TypeScript", "Tailwind", "TanStack"] },
  { name: "QA & Test Automation Lab", icon: "bug_report", repo: "bitelevate-qa-lab", project: "Sentinel Test Suite", text: "Own the reliability layer with contract tests, E2E coverage and CI gates.", stack: ["Playwright", "Pytest", "GitHub Actions"] },
  { name: "UI/UX Design Systems Lab", icon: "brush", repo: "bitelevate-design-lab", project: "Foundry Design Language", text: "Research, prototype and document a token-driven product design system.", stack: ["Figma", "Tokens", "Accessibility"] },
];

export const journey = [
  { num: "01", icon: "route", title: "Pick a lab", text: "Choose one of six tracks, from full stack engineering to design systems.", label: "Track selection" },
  { num: "02", icon: "fork_right", title: "Get your repo", text: "Your portal account is created automatically. Fork and clone your lab with a single command.", label: "Automatic provisioning" },
  { num: "03", icon: "commit", title: "Ship a PR a day", text: "Branch, build, test, open a pull request and paste the link into your workbench.", label: "Daily engineering habit" },
  { num: "04", icon: "verified", title: "Get reviewed and certified", text: "Mentors approve or request changes. Finish the roadmap and receive a verifiable certificate.", label: "Tamper-proof outcome" },
];

export const universities = ["SKIT Jaipur", "JECRC Foundation", "Poornima University", "Manipal University", "Amity", "Arya College"];

export const careersPerks = [
  { icon: "school", title: "Continuous tech learning", text: "Unlimited certifications, conferences and dedicated Research Fridays to explore new stacks." },
  { icon: "diversity_3", title: "Radical flexibility", text: "Remote-first work balanced with periodic team architectural syncs and retreats." },
  { icon: "rocket_launch", title: "High-impact ownership", text: "Architects, not resources. Influence the blueprint and product roadmap from day one." },
];

export const operatingModel = [
  { num: "01", title: "Doc-led culture", text: "We value clear documentation over endless meetings. If it is not in the blueprint, it does not exist." },
  { num: "02", title: "Asynchronous syncs", text: "We respect your flow state. Most communication happens asynchronously in engineering hubs." },
  { num: "03", title: "Optimistic reviews", text: "Peer reviews are collaborative, not critical. The goal is the best architectural outcome, together." },
  { num: "04", title: "Iterative sprints", text: "We ship fast but architect for the long term, balancing rapid delivery with technical rigor." },
];

const internAbout = (title: string) =>
  `As a ${title} at Cynbit Technologies, you will work inside a live product team rather than a training simulator. You will own a scoped track, ship production work weekly, and receive direct feedback from senior engineers or marketers. The programme is fully remote, structured around daily standups-as-written-updates and a Friday review.`;

const internResponsibilities = (track: string) => [
  `Own a defined ${track.toLowerCase()} workstream inside a real Cynbit product.`,
  "Ship weekly increments to a production repository or live campaign account.",
  "Write documentation and handover notes for everything you build.",
  "Present your sprint outcomes in a weekly review with your mentor.",
  "Follow Cynbit engineering and brand standards without shortcuts.",
];

const internRequirements = [
  "Currently pursuing or recently completed a relevant degree or equivalent portfolio.",
  "Evidence of self-directed work: repos, campaigns, case studies or design files.",
  "Clear written communication and reliable async working habits.",
  "Ability to commit to the full programme duration with daily availability.",
];

export const jobs: Job[] = [
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Engineering",
    track: "Engineering",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "2–4 years",
    summary: "Own end-to-end product delivery across Next.js, Node.js and PostgreSQL.",
    about: "We are looking for a full stack developer who enjoys moving between interface detail and system design. You will join a small product pod and own features from schema to shipped outcome, with direct access to users and clients.",
    responsibilities: [
      "Architect and ship features across Next.js, Node.js and PostgreSQL.",
      "Review code and improve shared patterns across the engineering team.",
      "Design database schemas and migrations with production safety in mind.",
      "Partner with design to turn prototypes into production-grade interfaces.",
      "Own deployments, monitoring and incident follow-through for your features.",
    ],
    requirements: [
      "Strong TypeScript and modern React experience in production.",
      "Comfort with relational databases, indexing and query performance.",
      "Experience with at least one cloud platform and containerised deployment.",
      "A portfolio of shipped products and clear written communication.",
    ],
    skills: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Docker", "AWS"],
    compensation: "₹8–16 LPA",
    openings: 2,
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    department: "Engineering",
    track: "Engineering",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "2–5 years",
    summary: "Build production AI agents, retrieval systems and evaluation pipelines.",
    about: "Our AI practice ships agents that operate inside real business workflows. You will work on retrieval, tool orchestration, evaluation and cost control, not slideware demos.",
    responsibilities: [
      "Design, deploy and evaluate LLM-powered workflows with measurable quality.",
      "Build retrieval and tool-use layers against real customer data.",
      "Create evaluation harnesses and guardrails before launch.",
      "Optimise latency, token spend and system reliability.",
      "Work with product and client teams to scope high-value automation.",
    ],
    requirements: [
      "Production Python experience and solid API engineering.",
      "Hands-on LLM application work: prompting, RAG, tool calling.",
      "Understanding of vector search and evaluation methodology.",
      "Ability to communicate limitations and risk to non-technical stakeholders.",
    ],
    skills: ["Python", "OpenAI", "LangGraph", "pgvector", "FastAPI", "AWS"],
    compensation: "₹10–22 LPA",
    openings: 2,
  },
  {
    slug: "devops-cloud-engineer",
    title: "DevOps / Cloud Engineer",
    department: "Engineering",
    track: "Engineering",
    type: "Full-time",
    location: "Remote",
    experience: "3–5 years",
    summary: "Own our cloud landing zones, CI/CD and production observability.",
    about: "You will make delivery boring in the best possible way: fast pipelines, reproducible infrastructure, sensible guardrails and clear incident response.",
    responsibilities: [
      "Design and maintain multi-account cloud infrastructure with Terraform.",
      "Build and harden CI/CD pipelines across product teams.",
      "Implement logging, tracing, alerting and cost visibility.",
      "Lead security reviews and disaster recovery exercises.",
      "Mentor engineers on operational ownership.",
    ],
    requirements: [
      "Strong AWS or Azure experience with production ownership.",
      "Infrastructure-as-code fluency, preferably Terraform.",
      "Kubernetes and container operations knowledge.",
      "Calm, documented incident response habits.",
    ],
    skills: ["AWS", "Terraform", "Kubernetes", "Docker", "Grafana", "Vault"],
    compensation: "₹12–20 LPA",
    openings: 1,
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    department: "Engineering",
    track: "Engineering",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "2–4 years",
    summary: "Design secure, observable APIs for our SaaS product ecosystem.",
    about: "You will own API and data layers for TenantEase and Cynbit Studio, with a strong emphasis on correctness, clear contracts and operational safety.",
    responsibilities: [
      "Design typed API contracts and domain models.",
      "Build background processing and integration pipelines.",
      "Write migration and rollback plans for schema evolution.",
      "Improve test coverage on business-critical paths.",
      "Collaborate on reliability reviews and postmortems.",
    ],
    requirements: [
      "Production experience with Node.js, Python or Go.",
      "Strong SQL and relational modelling skills.",
      "Experience with queues, caching and idempotency.",
      "Security-first instincts around auth and data access.",
    ],
    skills: ["Node.js", "PostgreSQL", "Redis", "FastAPI", "Docker"],
    compensation: "₹7–14 LPA",
    openings: 2,
  },
  {
    slug: "growth-manager",
    title: "Growth Manager",
    department: "Marketing & Growth",
    track: "Marketing",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "3–6 years",
    summary: "Own acquisition experiments and revenue outcomes across product lines.",
    about: "This is a builder's growth role. You will run structured experiments across SEO, paid, lifecycle and partnerships, and report on unit economics rather than impressions.",
    responsibilities: [
      "Own the growth experiment roadmap for a product or service line.",
      "Run and analyse acquisition tests across search, paid and lifecycle.",
      "Build reporting that connects spend to qualified pipeline.",
      "Work with content, design and engineering on landing experiences.",
      "Document wins, losses and reusable playbooks.",
    ],
    requirements: [
      "Hands-on B2B growth experience with measurable outcomes.",
      "Fluency with GA4, ad platforms and a CRM.",
      "Comfort with basic SQL or spreadsheet modelling.",
      "Strong writing and stakeholder communication.",
    ],
    skills: ["GA4", "SEO", "Paid Media", "HubSpot", "SQL", "CRO"],
    compensation: "₹9–18 LPA",
    openings: 1,
  },
  {
    slug: "marketing-executive",
    title: "Marketing Executive",
    department: "Marketing & Growth",
    track: "Marketing",
    type: "Full-time",
    location: "Jaipur / Hybrid",
    experience: "0–2 years",
    summary: "Execute campaigns, content calendars and reporting for Cynbit brands.",
    about: "A broad, hands-on role for someone early in their marketing career who wants exposure across content, social, performance and analytics.",
    responsibilities: [
      "Coordinate campaign delivery across channels and stakeholders.",
      "Publish and optimise content across social and email.",
      "Maintain dashboards and weekly performance summaries.",
      "Research audiences, competitors and creative references.",
      "Support events and community initiatives.",
    ],
    requirements: [
      "Any relevant degree or demonstrable marketing portfolio.",
      "Clean writing and attention to detail.",
      "Familiarity with basic analytics and scheduling tools.",
      "Curiosity and comfort with rapid feedback.",
    ],
    skills: ["Content", "Social Media", "Email", "GA4", "Canva"],
    compensation: "₹3.6–6 LPA",
    openings: 2,
  },
  {
    slug: "content-strategist",
    title: "Content Strategist",
    department: "Marketing & Growth",
    track: "Marketing",
    type: "Full-time",
    location: "Remote",
    experience: "2–4 years",
    summary: "Architect the editorial engine behind Cynbit's technical authority.",
    about: "You will own the content roadmap: deciding what to publish, why it matters to a technical audience, and how it compounds into search and demand.",
    responsibilities: [
      "Build and maintain a quarterly editorial roadmap.",
      "Write and edit deeply technical, evidence-led articles.",
      "Brief designers and subject-matter experts.",
      "Improve existing content based on search and conversion data.",
      "Maintain a consistent, credible brand voice.",
    ],
    requirements: [
      "Strong writing portfolio in technology or B2B.",
      "Working knowledge of SEO and content analytics.",
      "Ability to interview engineers and translate their work.",
      "Editorial discipline and reliable delivery.",
    ],
    skills: ["Editorial", "Technical SEO", "B2B Writing", "Research"],
    compensation: "₹6–12 LPA",
    openings: 1,
  },
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    department: "Business",
    track: "Business",
    type: "Full-time",
    location: "Jaipur",
    experience: "1–3 years",
    summary: "Build qualified opportunity pipelines for software and AI engagements.",
    about: "You will research, qualify and engage prospective clients, working closely with technical architects to shape the right engagement.",
    responsibilities: [
      "Research target accounts and identify genuine need.",
      "Run outbound and inbound qualification conversations.",
      "Draft tailored proposals with technical stakeholders.",
      "Maintain accurate pipeline hygiene in the CRM.",
      "Hand over signed engagements cleanly to delivery.",
    ],
    requirements: [
      "Prior B2B sales or business development experience.",
      "Comfort discussing technical products and services.",
      "Strong writing and follow-through.",
      "Data-driven pipeline management.",
    ],
    skills: ["Prospecting", "CRM", "Proposals", "Discovery"],
    compensation: "₹4.8–9 LPA + incentives",
    openings: 2,
  },
  ...([
    ["full-stack-developer-intern", "Full Stack Developer Intern", "Tech Internships", "Engineering"],
    ["backend-developer-intern", "Backend Developer Intern", "Tech Internships", "Engineering"],
    ["ai-ml-engineer-intern", "AI / ML Engineer Intern", "Tech Internships", "Engineering"],
    ["ui-ux-design-intern", "UI/UX Design Intern", "Tech Internships", "Engineering"],
    ["qa-testing-intern", "QA Testing Intern", "Tech Internships", "Engineering"],
    ["digital-marketing-intern", "Digital Marketing Intern", "Marketing & Growth Internships", "Marketing & Growth"],
    ["growth-marketing-intern", "Growth Marketing Intern", "Marketing & Growth Internships", "Marketing & Growth"],
    ["content-marketing-intern", "Content Marketing Intern", "Marketing & Growth Internships", "Marketing & Growth"],
    ["social-media-brand-intern", "Social Media & Brand Intern", "Marketing & Growth Internships", "Marketing & Growth"],
    ["campus-ambassador-campus-relations-intern", "Campus Ambassador / Campus Relations Intern", "Marketing & Growth Internships", "Marketing & Growth"],
    ["business-development-intern", "Business Development Intern", "Business Internships", "Business"],
    ["hr-talent-acquisition-intern", "HR & Talent Acquisition Intern", "Business Internships", "Business"],
  ] as const).map(([slug, title, track]) => ({
    slug,
    title,
    department: "Internships" as Job["department"],
    track,
    type: "Internship",
    location: "Remote / Jaipur",
    experience: "Students & graduates",
    summary:
      track === "Tech Internships"
        ? `Work inside a production ${title.replace(" Intern", "").toLowerCase()} track with daily reviews.`
        : `Own a real ${title.replace(" Intern", "").toLowerCase()} workstream with direct mentorship.`,
    about: internAbout(title),
    responsibilities: internResponsibilities(title.replace(" Intern", "")),
    requirements: internRequirements,
    skills:
      track === "Tech Internships"
        ? ["Git", "Problem solving", "Documentation", "Code review"]
        : ["Communication", "Research", "Ownership", "Analytics"],
    compensation: "Performance stipend + verified certificate",
    openings: 3,
  })),
];

export const diaryEntries: Diary[] = [
  {
    slug: "attendance-chase",
    icon: "schedule",
    tag: "Attendance",
    quote: "Attendance became more about survival than learning.",
    excerpt: "Somewhere between 75% and 80%, I stopped asking what I understood and started asking how many more classes I could afford to miss.",
    author: "Anonymous Student",
    role: "Engineering Student",
    date: "Sep 2025",
    readTime: "4 min",
    body: [
      "Somewhere between 75% and 80%, I stopped asking what I understood and started asking how many more classes I could afford to miss.",
      "I was attending lectures with a fever, not because the class was important, but because a number on a portal was more important than how my body felt. The number was never explained to us. It simply existed, and everything else adjusted around it.",
      "The strange part is that I did not become a worse learner. I became a better accountant. I calculated breaks between periods, timed my entry after a roll call, and learned which teachers actually checked. None of that arithmetic is in my syllabus, yet it consumed more of my attention than any semester.",
      "What I wish someone had told me: attendance is a signal, not a verdict. If you are struggling, say it out loud to one person. A mentor, a friend, a counsellor. The system is not designed to hear silence.",
      "I eventually passed the semester. I do not remember what I learned in the classes I forced myself to attend. I remember the guilt, and I remember deciding that I would never let a portal decide whether I deserved to rest.",
    ],
  },
  {
    slug: "perfect-timeline-myth",
    icon: "timer",
    tag: "Expectations",
    quote: "I had my entire life planned out when I joined college.",
    excerpt: "Placement in year three, a product company, a good package, then a master's abroad. By year two, the plan had started to fall apart quietly.",
    author: "Anonymous Student",
    role: "Computer Science Student",
    date: "Aug 2025",
    readTime: "5 min",
    body: [
      "I had my entire life planned out when I joined college. Placement in year three, a product company, a good package, then a master's abroad. I had the timeline memorised before my first lecture.",
      "By year two, the plan had started to fall apart quietly. Not dramatically. Nobody failed. I just looked around and realised everyone else's plan looked different, and mine was the only one I could not seem to keep.",
      "The comparison was the loudest part. A classmate had a research internship. Another had a startup. A third had a GitHub with more green squares than my calendar. I had a perfect plan and no evidence.",
      "What helped was not a better plan. It was shrinking the plan down to something I could finish this month. One project. One public repository. One honest review. The timeline got smaller and, eventually, so did the sound of everyone else.",
      "If you are in year two and the plan is collapsing: good. The version of your life that fits on a poster is rarely the one worth living.",
    ],
  },
  {
    slug: "hostel-nights-heart-to-hearts",
    icon: "nightlight",
    tag: "Belonging",
    quote: "One sleepless hostel night turned into a deep conversation about fears and dreams.",
    excerpt: "We were four people pretending to sleep in the same room, each carrying something we had not said out loud. Then someone spoke.",
    author: "Anonymous Student",
    role: "Hostel Resident",
    date: "Sep 2025",
    readTime: "4 min",
    body: [
      "We were four people pretending to sleep in the same room, each carrying something we had not said out loud. Then someone said, 'Does anyone else feel like they are faking it?'",
      "The relief was immediate. Three voices answered at once. The student with the best marks was terrified of placements. The one who seemed to know everyone was lonely. The one who never spoke had been waiting weeks for someone to ask.",
      "We talked until the corridor lights went out, and then we kept talking in the dark. Not about solutions. About the exact shape of the fear. That conversation was more useful than any orientation session.",
      "I am not suggesting that one night fixes anything. But I am suggesting that the story you are telling yourself in silence is usually bigger than the truth, and it shrinks when it is shared.",
      "If you are in a hostel room tonight, ask the question. There is almost certainly someone waiting for permission to answer.",
    ],
  },
  {
    slug: "silent-battle-self-doubt",
    icon: "psychology",
    tag: "Confidence",
    quote: "The first week of college made me feel behind everyone else.",
    excerpt: "I did not speak in class for six weeks. Then a senior asked me what I was working on, and I realised my problem was not knowledge.",
    author: "Anonymous Student",
    role: "1st Year Student",
    date: "Aug 2025",
    readTime: "4 min",
    body: [
      "I did not speak in class for six weeks. Everyone seemed to already know the words, the tools, the inside references. I had cleared the entrance exam but I felt like a visitor.",
      "A senior asked me what I was working on. I said, 'Nothing useful.' He asked me to show him anyway. I opened a messy file with a half-finished calculator. He looked at it and said, 'This is week one. What did you expect?'",
      "That sentence rearranged my brain. I had been comparing my progress against people who were at different points in the same project. I was not behind. I was early.",
      "I still get the feeling. But now I have a response to it: show someone what you have, and let them calibrate. Isolation inflates everything, including the evidence against you.",
      "If you are quiet in your first weeks, borrow someone else's perspective. The architecture of confidence is mostly evidence, and evidence starts small.",
    ],
  },
  {
    slug: "no-direction-after-four-years",
    icon: "explore_off",
    tag: "Direction",
    quote: "Everyone said college would give me clarity.",
    excerpt: "Nobody tells you that clarity is not a graduation requirement. You can finish with a degree and no idea which door to walk through.",
    author: "Anonymous Student",
    role: "Final Year Student",
    date: "Jul 2025",
    readTime: "5 min",
    body: [
      "Everyone said college would give me clarity. I waited patiently for the moment it would arrive, ideally before the placement season. It did not arrive.",
      "Instead I got a degree, a resume draft, and a growing suspicion that I had been optimising for the wrong thing. I had good marks and no conviction about what came next.",
      "What changed was a deliberate experiment: I gave myself eight weeks to work on one thing with other people. Not for marks. Not for a resume. Just to see whether I liked the work enough to keep doing it on a Saturday.",
      "I did. Not every day, and not perfectly. But the direction came from contact with the work, not from thinking about it hard enough at 2 a.m.",
      "If you are finishing college without answers, stop treating clarity as a prerequisite. Try the smallest version of a life you are curious about. Direction is a byproduct of movement.",
    ],
  },
  {
    slug: "busy-not-smart",
    icon: "auto_stories",
    tag: "Burnout",
    quote: "Four semesters in, and all I've really learned is how to pull all-nighters.",
    excerpt: "Productivity is not the same as progress. I learned the difference the semester my body forced the issue.",
    author: "Anonymous Student",
    role: "4th Semester Student",
    date: "Jun 2025",
    readTime: "4 min",
    body: [
      "I was proud of being busy. Twelve tabs open, three notebooks, a calendar with no white space. It looked like discipline. It was mostly avoidance with better branding.",
      "The semester my body forced the issue, I had to cut my commitments in half. I expected my work quality to drop. It improved. I was finally giving each task enough attention to finish it properly.",
      "It is difficult to admit that hustle can be an excuse. When you are always rushing, nobody asks you to sit with a hard problem long enough to actually understand it.",
      "I now ask a smaller, less flattering question at the start of the week: what would actually move me forward? The honest answer is rarely 'more hours'.",
      "Pulling all-nighters is a skill. Knowing when not to is a career.",
    ],
  },
  {
    slug: "loneliness-in-college",
    icon: "group_off",
    tag: "Loneliness",
    quote: "Sometimes I wonder if people even know I exist on campus.",
    excerpt: "You can be surrounded by thousands of people and still feel invisible. Here is what it took to say yes to one invitation.",
    author: "Anonymous Student",
    role: "3rd Year Student",
    date: "May 2025",
    readTime: "4 min",
    body: [
      "You can be surrounded by thousands of people and still feel invisible. I was in my third year before I admitted that to anyone.",
      "I was not disliked. I was simply not present. I went to class, came back, ate in my room, and counted that as a full social life. Invitations stopped arriving because I had stopped being findable.",
      "What worked was embarrassingly small. I said yes to a study group I did not strictly need. Then to a festival volunteer shift. Then to tea. One invitation at a time, my actual life expanded.",
      "If you are lonely and reading this on your phone in a corridor: you are not invisible, but you may be unlocatable. Send one message. Join one room. The goal is not a crowd. It is one person who notices when you are quiet.",
      "The hardest part was the first yes. The rest was just showing up.",
    ],
  },
  {
    slug: "hustle-culture-side-effects",
    icon: "bolt",
    tag: "Well-being",
    quote: "The word 'hustle' follows students everywhere.",
    excerpt: "LinkedIn told me to wake up at five. My timetable said something else. I spent a year failing a standard nobody had defined.",
    author: "Anonymous Student",
    role: "Engineering Student",
    date: "May 2025",
    readTime: "5 min",
    body: [
      "The word 'hustle' follows students everywhere. It is in reels, in senior advice, in the captions of people whose real lives nobody can inspect.",
      "I spent a year failing a standard nobody had defined. I was supposed to build a startup, maintain a portfolio, learn cloud, lift weights, and read philosophy. I did none of it well and felt worse each month.",
      "The turning point was asking what I actually needed. One marketable skill. One healthy schedule. One friend I could call on a bad day. The moment I wrote those down, the noise lost authority.",
      "Ambitious peers are useful when they raise your standards and exhausting when they define them. There is a difference between being inspired and being measured by a feed.",
      "You are allowed to build an ordinary, sustainable, impressive life at your own pace. The line between discipline and self-harm is worth learning early.",
    ],
  },
];

const article = (
  slug: string,
  title: string,
  category: string,
  readTime: string,
  date: string,
  excerpt: string,
  body: { heading: string; paragraphs: string[] }[],
  featured = false
): BlogPost => ({
  slug,
  title,
  category,
  readTime,
  date,
  author: "Cynbit Technologies",
  excerpt,
  featured,
  sections: body.map((s) => ({ heading: s.heading, body: s.paragraphs })),
});

const commonSections = (subject: string) => [
  {
    heading: "The architecture before the tool",
    paragraphs: [
      `Most teams approach ${subject} by picking a vendor first. That sequence is backwards. The durable advantage comes from mapping the decision you are trying to improve, the data available at that moment, and the cost of being wrong.`,
      "Start with a single workflow and write down every hand-off. Where does information change format? Where does a human wait? Where does an error surface too late? Those are the seams worth automating.",
      "Only then evaluate tools. A platform that fits your seam will outperform a more impressive platform that requires you to rewire the business around it.",
    ],
  },
  {
    heading: "Measure the thing that matters",
    paragraphs: [
      "Vanity metrics hide weak implementation. Track cycle time, error rate, escalation quality and the number of human interventions required per hundred runs. If the intervention count is not falling, you have added surface area, not leverage.",
      "Set a baseline before launch and commit to reviewing it after two weeks and eight weeks. Systems that are not evaluated drift into expensive folklore.",
    ],
  },
  {
    heading: "Where most implementations fail",
    paragraphs: [
      "The three recurring failures are unowned data, unclear escalation and silent degradation. Data becomes stale because nobody owns refresh. Escalation is undefined, so staff bypass the system. Quality decays without anyone noticing because the dashboard is beautiful and shallow.",
      "Assign a human owner for every automated workflow. Define what happens when confidence is low. Instrument the path, not only the outcome.",
    ],
  },
  {
    heading: "A practical starting point",
    paragraphs: [
      `If you are starting with ${subject}, choose one high-frequency workflow, instrument it honestly, and ship a narrow version in two to three weeks. Use the result to earn the right to expand.`,
      "The goal is not maximum automation. It is a system your team trusts enough to depend on, and understands enough to repair.",
    ],
  },
];

export const blogPosts: BlogPost[] = [
  article(
    "best-automation-tools-2026",
    "Best Business Automation Tools in 2026",
    "IT Strategy",
    "14 min read",
    "May 20, 2026",
    "Efficiency isn't just about working harder; it's about using the right leverage. Discover the essential business automation stack for scaling in 2026.",
    [
      {
        heading: "The 2026 automation stack, grouped by job",
        paragraphs: [
          "The most useful way to read an automation tool list is by the job it removes, not the category a vendor chose. In 2026, the practical stack separates into four layers: orchestration, intelligence, data movement and verification.",
          "Orchestration tools such as n8n, Make and Temporal handle the choreography. Intelligence layers — model providers and agent frameworks — handle ambiguous interpretation. Data movement covers your warehouse, queues and API gateways. Verification is the layer most teams forget: evaluation harnesses, audit logs and human review queues.",
        ],
      },
      {
        heading: "Choose boring infrastructure under clever automation",
        paragraphs: [
          "The teams with reliable automation are usually the ones with unexciting infrastructure. Idempotent jobs, typed contracts, retries with backoff, and an alert that fires when a workflow stops. The clever part should be isolated to the decision layer.",
          "If the whole system depends on one tool's uptime or proprietary pricing model, that is a business risk disguised as a feature.",
        ],
      },
      {
        heading: "The evaluation budget nobody plans for",
        paragraphs: [
          "Reserve at least 20% of every automation project for evaluation and maintenance. Build a small test set of real historical cases, define what a correct outcome looks like, and re-run it whenever a prompt, model or data source changes.",
          "This is the difference between a demo that impressed a room in March and a workflow operations still trusts in December.",
        ],
      },
    ],
    true
  ),
  article("ai-digital-marketing-revolution", "How AI is Revolutionizing Digital Marketing in 2026", "Marketing", "15 min read", "Apr 26, 2026", "Marketing has moved from mass-broadcasting to mathematical precision. Discover how AI is transforming SEO, content strategy, and paid acquisition.", commonSections("AI-assisted marketing")),
  article("top-web-development-trends-2026", "Top Web Development Trends in 2026", "Web Development", "14 min read", "Mar 26, 2026", "Static sites are a memory. Explore the transition to AI-native interfaces, decentralized frontends, and performance-first engineering.", commonSections("AI-native web architecture")),
  article("future-ai-customer-support", "Future of AI-Powered Customer Support Systems", "AI Chatbots", "13 min read", "Feb 26, 2026", "Explore the next frontier of customer service: multimodal AI, emotional intelligence, and proactive problem-solving before the user notices.", commonSections("AI customer support")),
  article("best-crm-automation-strategies", "Best CRM Automation Strategies for Modern Companies", "IT Strategy", "14 min read", "Jan 26, 2026", "Is your CRM a graveyard of data or a revenue-generating engine? Turn customer data into actionable growth.", commonSections("CRM automation")),
  article("small-business-ai-automation", "How Small Businesses Can Automate Operations Using AI", "Business Automation", "14 min read", "Jan 14, 2026", "You don't need an enterprise budget to compete with giants. The practical, cost-effective AI strategies that help small businesses scale.", commonSections("small business automation")),
  article("ai-automation-trends-2026", "AI Automation Trends That Will Define 2026", "IT Strategy", "12 min read", "Jan 08, 2026", "Agents that act, systems that verify, and teams that govern. The trends separating real automation from expensive theatre.", commonSections("company-wide automation")),
  article("ai-agents-business-operations", "AI Agents Are Rewriting Business Operations", "AI Chatbots", "13 min read", "Dec 18, 2025", "Autonomous agents are moving from experiments into operating budgets. Here is how to deploy them without losing control.", commonSections("autonomous agents")),
  article("data-privacy-advantage", "The Data Privacy Advantage", "IT Strategy", "11 min read", "Dec 05, 2025", "Privacy is not a compliance tax. It is a product advantage that compounds when architecture is designed around trust.", commonSections("privacy-first architecture")),
  article("ai-first-learning", "AI-First Learning: Education After the Chatbot", "Education", "12 min read", "Nov 22, 2025", "When every student has an answer machine, the skill that matters is judgment. What schools should build instead.", commonSections("AI-first learning")),
  article("serverless-mesh-future", "The Serverless Mesh and the Future of Backends", "Cloud Architecture", "13 min read", "Nov 10, 2025", "Functions are not an architecture. The emerging serverless mesh promises contracts, observability and sane cost controls.", commonSections("serverless architecture")),
  article("ai-social-media-automation", "AI Social Media Automation Without Losing Your Voice", "Marketing", "10 min read", "Oct 28, 2025", "Automate the calendar, not the personality. A practical operating model for AI-assisted brand publishing.", commonSections("social publishing automation")),
  article("ai-transforming-hiring-recruitment", "How AI Is Transforming Hiring and Recruitment", "IT Strategy", "12 min read", "Oct 15, 2025", "Screening at scale can amplify bias if you are careless. A systems view of AI in the hiring pipeline.", commonSections("AI hiring systems")),
  article("inclusive-digital-communities", "Building Inclusive Digital Communities", "Community", "10 min read", "Oct 02, 2025", "Accessibility, anonymity and moderation are architecture decisions. How to build spaces more people can actually join.", commonSections("inclusive community platforms")),
  article("efficiency-killing-transformation", "When Efficiency Kills Transformation", "Business Automation", "11 min read", "Sep 20, 2025", "Optimising a broken process makes it faster and harder to replace. When to automate less and rethink more.", commonSections("process transformation")),
  article("why-startups-need-custom-dashboards", "Why Startups Need Custom Dashboards", "IT Strategy", "10 min read", "Sep 08, 2025", "Off-the-shelf analytics show what happened. A custom operating dashboard shows what to do next.", commonSections("custom operating dashboards")),
  article("document-extraction-ai-benefits", "The Real Benefits of Document Extraction AI", "AI Chatbots", "11 min read", "Aug 26, 2025", "OCR reads characters. Extraction understands meaning. The operational difference is larger than vendors suggest.", commonSections("document extraction AI")),
  article("ai-vs-traditional-software", "AI vs Traditional Software: A Useful Distinction", "AI Chatbots", "12 min read", "Aug 12, 2025", "Probabilistic systems fail differently. Design, contract and test them on those terms.", commonSections("AI and traditional software")),
  article("ai-lead-generation", "AI Lead Generation That Respects the Buyer", "Marketing", "10 min read", "Jul 30, 2025", "Personalisation is not the same as relevance. Build targeting that earns attention instead of harvesting it.", commonSections("AI lead generation")),
  article("best-ai-tools-startups", "The Best AI Tools for Early-Stage Startups", "IT Strategy", "12 min read", "Jul 16, 2025", "A deliberately short stack for teams that need leverage more than another subscription.", commonSections("startup AI tooling")),
  article("future-saas-development", "How AI Changes SaaS Product Development", "Web Development", "13 min read", "Jul 02, 2025", "From onboarding to support, embedded intelligence is becoming a product requirement rather than a feature.", commonSections("AI-native SaaS development")),
  article("ai-chatbots-vs-human-support", "AI Chatbots vs Human Support: Finding the Balance", "AI Chatbots", "11 min read", "Jun 18, 2025", "The best support system is not a choice between people and machines. It is a well-designed handoff.", commonSections("support automation")),
  article("top-productivity-automation-ideas", "Fifteen Productivity Automations Worth Building", "Business Automation", "10 min read", "Jun 04, 2025", "Small, boring automations often return more than ambitious transformations. A checklist to start from.", commonSections("workflow productivity")),
  article("why-data-dashboards-essential", "Why Data Dashboards Are Essential for Growth", "IT Strategy", "10 min read", "May 21, 2025", "A dashboard is an argument. Make sure yours argues for the decision you actually need to make.", commonSections("growth dashboards")),
  article("ai-powered-business-guide", "A Practical Guide to an AI-Powered Business", "IT Strategy", "13 min read", "May 07, 2025", "From literacy to governance: a staged guide to making AI useful in a real operating company.", commonSections("AI-powered business")),
];

export const faqs = [
  { q: "How can I start a project with Cynbit?", a: "Reach out via email or phone, or use the blueprint form on our contact page. We will schedule a discovery call to understand your requirements and architectural needs, then send you a scoped overview before any commitment." },
  { q: "Do you offer custom AI automation solutions?", a: "Yes. We specialise in building custom AI agents, LLM integrations, retrieval systems and automated business workflows tailored to your specific operations. We start from a narrow, measurable workflow rather than a general-purpose chatbot." },
  { q: "Where is Cynbit Technologies located?", a: "Our core engineering hub is at 32/115 Pratap Nagar, Jaipur, Rajasthan, 302033. We serve visionaries and enterprises globally, and our delivery model is remote-first." },
  { q: "Can I join the BitElevate programme?", a: "Absolutely. BitElevate is a 100% remote software engineering programme for students and graduates. Choose one of six tracks, get a real repository, submit daily pull requests and receive senior reviews. Start from the BitElevate page." },
  { q: "How long does a typical engagement take?", a: "Discovery and blueprinting takes one to two weeks. Production builds typically run ten to sixteen weeks depending on scope. We always ship in inspectable increments so you can test value before the final launch." },
  { q: "Do you work with early-stage startups?", a: "Yes. We work with early-stage teams on focused builds, then scale the architecture as traction increases. Our engagement can be as small as a technical audit or a two-week discovery sprint." },
];

export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    kicker: "Transparency",
    updated: "Last updated: May 20, 2026",
    intro: "Cynbit Technologies respects your privacy. This policy explains what we collect, why we collect it, and the choices available to you when you use our website, products and BitElevate programme.",
    sections: [
      { heading: "Information we collect", body: ["We collect information you provide directly: your name, email address, company, phone number and message when you submit a form, apply to a role, join BitElevate or subscribe to our briefing.", "We also collect limited technical information automatically, including device type, browser, approximate location derived from IP, referring pages and interaction events. This helps us keep the site secure and understand which content is useful."] },
      { heading: "How we use information", body: ["We use your information to respond to inquiries, deliver contracted services, operate your account, process applications, send requested communications, and improve the reliability and relevance of our services.", "We do not sell personal data. We do not use dark patterns to obtain consent, and we do not make automated decisions with legal effect without human review."] },
      { heading: "Legal bases and retention", body: ["Where applicable, we rely on your consent, performance of a contract, legitimate business interests or legal obligation. We retain inquiry records for up to 24 months, applicant records for up to 18 months, and contractual records for the period required by law.", "When retention ends, data is deleted or irreversibly anonymised."] },
      { heading: "Sharing and processors", body: ["We share data with service providers who help us operate securely, such as cloud hosting, email delivery, analytics and payment processing. These processors are bound by confidentiality and data protection obligations.", "We may disclose data where legally required, or to protect the rights and safety of our users and systems."] },
      { heading: "Your rights", body: ["Depending on your location, you may request access, correction, deletion, restriction or portability of your personal data, and object to certain processing. Email opportunities@cynbit.in with the subject line Data Request.", "You may unsubscribe from marketing at any time using the link in every email. Essential service messages may still be sent when you have an active account."] },
      { heading: "Security and contact", body: ["We use encryption in transit, least-privilege access, audit logging and routine dependency review. No system is perfectly secure, but we design for containment and disclose incidents promptly.", "For privacy questions or grievances, contact opportunities@cynbit.in, or write to 32/115 Pratap Nagar, Jaipur, Rajasthan, 302033, India."] },
    ],
  },
  terms: {
    title: "Terms of Service",
    kicker: "Agreement",
    updated: "Last updated: May 20, 2026",
    intro: "These terms govern your use of the Cynbit Technologies website and any services you engage from us. By using the site, you agree to these terms.",
    sections: [
      { heading: "Scope of services", body: ["Cynbit provides software engineering, AI automation, digital growth and educational programmes. Specific deliverables, timelines and fees are defined in a separate statement of work or order form.", "Website content is informational and does not itself constitute a binding offer."] },
      { heading: "Your responsibilities", body: ["You agree to provide accurate information, maintain the confidentiality of account credentials and use the site lawfully. You may not attempt to disrupt our systems, scrape content at scale, or use our services to infringe the rights of others.", "For BitElevate, you agree to submit your own work, follow the programme code of conduct and respect the confidentiality requirements in your lab repository."] },
      { heading: "Intellectual property", body: ["Unless otherwise agreed in writing, Cynbit owns the website content, brand assets and underlying frameworks. Client deliverables transfer to the client on full payment, as specified in the applicable agreement.", "Third-party open-source software remains governed by its own licences."] },
      { heading: "Payment and refunds", body: ["Invoices are due as stated in the order form. Late payments may pause delivery. Programme fees are non-refundable once a cohort begins, except where required by applicable law or explicitly stated at purchase.", "Taxes are charged where applicable."] },
      { heading: "Limitation of liability", body: ["To the maximum extent permitted by law, Cynbit is not liable for indirect, incidental or consequential damages. Our aggregate liability is limited to the fees paid for the relevant service in the preceding twelve months.", "Nothing in these terms limits liability that cannot lawfully be limited."] },
      { heading: "Governing law", body: ["These terms are governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Jaipur, Rajasthan, following a good-faith attempt at resolution.", "Material changes will be posted on this page with an updated date."] },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    kicker: "Preferences",
    updated: "Last updated: May 20, 2026",
    intro: "Cookies and similar technologies help our site function, remember your preferences and understand aggregate usage. You control non-essential cookies through the consent banner.",
    sections: [
      { heading: "Essential cookies", body: ["These are required for security, routing, load balancing and storing your cookie choices. They cannot be disabled without breaking the site."] },
      { heading: "Analytics cookies", body: ["Analytics helps us measure page performance and content usefulness in aggregate. We avoid collecting sensitive personal information and do not use analytics to build advertising profiles."] },
      { heading: "Preference cookies", body: ["Preference cookies remember choices such as reduced motion, consent state or interface settings. They are stored only after you opt in or make the relevant choice."] },
      { heading: "Managing your choices", body: ["You can change your global cookie preference using the Manage Preferences control in the site footer or the consent banner. Clearing site data removes stored choices.", "Most browsers also let you block cookies. Blocking essential cookies may affect site functionality."] },
      { heading: "Updates and contact", body: ["We review this policy when our tooling changes. For questions, email opportunities@cynbit.in with the subject Cookie Policy."] },
    ],
  },
};

export const footerColumns = [
  { title: "Explore", links: [ { label: "About Us", href: "/story" }, { label: "Core Team", href: "/team" }, { label: "Our Services", href: "/services" }, { label: "Product Suite", href: "/products" }, { label: "Student Internship", href: "/bitelevate" } ] },
  { title: "Impact", links: [ { label: "Social Initiatives", href: "/impact" }, { label: "Expert Blog", href: "/blog" }, { label: "Student Diaries", href: "/diaries" }, { label: "Case Studies", href: "/case-studies" }, { label: "Navigation Map", href: "/navigation" } ] },
  { title: "Trust", links: [ { label: "Careers", href: "/careers" }, { label: "Verify Credential", href: "/verify" }, { label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }, { label: "Cookie Policy", href: "/cookies" } ] },
];
