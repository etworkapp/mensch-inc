import studioHeroImg from '../assets/images/mensch_studio_hero_1797098811426.jpg';
import engineeringCraftImg from '../assets/images/mensch_engineering_craft_1797098812557.jpg';
import systemsVaultImg from '../assets/images/mensch_systems_vault_1797098813644.jpg';
import oneDocumentPreviewImg from '../assets/images/hero_one_document_device_1797098465517.jpg';

export interface CompanySnapshotMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EngineeringBenchmark {
  metric: string;
  label: string;
  context: string;
}

export interface CompanyPillar {
  index: string;
  title: string;
  summary: string;
}

export interface EngineeringDivision {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  spanClass: string;
}

export interface SectorSolution {
  index: string;
  sector: string;
  challenge: string;
  architecture: string;
  outcome: string;
}

export interface TechStackDomain {
  id: 'mobile' | 'web' | 'document' | 'devsecops';
  label: string;
  headline: string;
  description: string;
  layers: {
    name: string;
    role: string;
    rationale: string;
  }[];
}

export interface EngagementModel {
  index: string;
  title: string;
  cadence: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
}

export interface EngineeringBrief {
  id: string;
  index: string;
  category: string;
  readTime: string;
  publishedDate: string;
  title: string;
  abstract: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface PortfolioProduct {
  id: string;
  name: string;
  category: 'active' | 'pipeline';
  stageLabel: string;
  packageId: string;
  platform: string;
  lastUpdated: string;
  summary: string;
  caseStudy?: {
    challenge: string;
    architecture: string;
    outcome: string;
  };
  details: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  image?: string;
  imageAlt?: string;
}

export interface ProcessStage {
  id: 'specification' | 'engineering' | 'testing' | 'production';
  index: string;
  label: string;
  headline: string;
  summary: string;
  outputs: string[];
  qualityGates: string[];
}

export interface SecurityCommitment {
  title: string;
  detail: string;
}

export type LegalDocKey = 'privacy' | 'terms' | 'distribution';

export interface LegalDocument {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const STUDIO_ASSETS = {
  studioHero: studioHeroImg,
  engineeringCraft: engineeringCraftImg,
  systemsVault: systemsVaultImg,
  oneDocumentPreview: oneDocumentPreviewImg,
} as const;

export const COMPANY_IDENTITY = {
  name: 'Mensch Inc',
  legalClassification: 'Independent Software & Enterprise Mobile Engineering Studio',
  contactEmail: 'menschsoftwaredeveloment@gmail.com',
  playAccountType: 'Personal account',
  primaryPlatform: 'Android / Google Play',
  foundedYear: '2026',
  latestConsoleSync: '11 Dec 2026',
  productionApps: '0 apps',
  internalTestingApps: '1 app (One Document)',
  policyTasks: '0 apps',
  publishingSubmissions: '0 apps',
  metricsPeriod: 'Last 28 days',
} as const;

export const HERO_COMPANY_STRIP: CompanySnapshotMetric[] = [
  {
    label: 'Publisher & Studio',
    value: 'Mensch Inc',
    detail: 'Independent software engineering studio',
  },
  {
    label: 'Primary Platform',
    value: 'Android / Google Play',
    detail: 'Native utilities & enterprise-grade document tools',
  },
  {
    label: 'Active Release Pipeline',
    value: '1 Internal Testing Build',
    detail: 'One Document · Updated 11 Dec 2026',
  },
  {
    label: 'Compliance & Standing',
    value: '0 Policy Tasks',
    detail: '0 production apps · 4 verified first opens (28d)',
  },
];

export const ENGINEERING_BENCHMARKS: EngineeringBenchmark[] = [
  {
    metric: '< 600 ms',
    label: 'Cold-Launch Performance Target',
    context: 'Engineered for immediate mobile readiness without splash-screen drag.',
  },
  {
    metric: '0 KB',
    label: 'Silent Document Telemetry',
    context: 'User files stay strictly on device hardware—zero background uploads.',
  },
  {
    metric: '100%',
    label: 'Offline Core Execution',
    context: 'Full parsing, search, and document workflows operate in air-gapped environments.',
  },
  {
    metric: 'API 26–35',
    label: 'Modern Android Lifecycle Span',
    context: 'Scoped storage discipline and hardware-accelerated rendering across OEM tiers.',
  },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    index: '01.',
    title: 'Deterministic Software Craft',
    summary:
      'High-performing software behaves predictably under load. We architect lean native codebases with explicit memory budgets, rapid startup times, and zero bloated runtime wrappers.',
  },
  {
    index: '02.',
    title: 'Zero-Trust Local Privacy',
    summary:
      'Leading enterprises treat data minimization as a first-class architectural constraint. Mensch Inc executes file inspection, indexing, and core utility logic directly on device hardware.',
  },
  {
    index: '03.',
    title: 'Executive Interface Clarity',
    summary:
      'Complex work demands calm, legible tools. We replace cluttered toolbars and ad-driven dark patterns with disciplined typography, high-contrast surfaces, and direct keyboard/touch ergonomics.',
  },
  {
    index: '04.',
    title: 'Auditable Release Governance',
    summary:
      'Every product follows staged Google Play validation—Internal testing, Closed cohort verification, and Android Vitals profiling—ensuring policy compliance before public availability.',
  },
];

export const ENGINEERING_DIVISIONS: EngineeringDivision[] = [
  {
    index: '01.',
    title: 'Native Android Product Engineering',
    subtitle: 'High-throughput mobile architecture & systems polish',
    description:
      'Inspired by the engineering rigor of top global software organizations, our mobile division builds compact Android App Bundles tuned for low latency, predictable battery behavior, and rock-solid frame pacing across flagship and mid-tier devices.',
    deliverables: [
      'Signed Android App Bundle (AAB) engineering with Play App Signing',
      'Bounded LRU caching and low-overhead background thread execution',
      'WCAG AA high-contrast dark ergonomics for long reading sessions',
      'Forward-compatible SDK engineering across Android 8.0 through Android 15+',
    ],
    image: STUDIO_ASSETS.engineeringCraft,
    imageAlt: 'Matte black Android test handsets and precision drafting instruments on a dark slate studio workbench',
    spanClass: 'lg:col-span-7',
  },
  {
    index: '02.',
    title: 'Document Intelligence & Utility Systems',
    subtitle: 'Structured file parsing & fast knowledge retrieval',
    description:
      'Modern teams spend hours navigating contracts, technical manuals, and specifications on mobile screens. We build dedicated parsing and search engines that make dense documents instantaneously navigable without server latency.',
    deliverables: [
      'On-device PDF structural parsing, header auditing, and outline trees',
      'Cross-page phrase search and clean text extraction pipelines',
      'Lexical metrics, reading-duration modeling, and metadata inspection',
      'Zero-clutter document workflows built for decisive review',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    index: '03.',
    title: 'Privacy & Scoped-Data Architecture',
    subtitle: 'Security-by-design & minimal permission surfaces',
    description:
      'Enterprise buyers and everyday professionals increasingly reject cloud-mandatory utilities that monetize private documents. Every Mensch Inc architecture treats offline capability and strict permission scoping as non-negotiable.',
    deliverables: [
      '100% offline-capable execution for confidential document inspection',
      'Android Storage Access Framework integration with zero broad storage grabs',
      'Transparent Google Play Data Safety documentation and privacy policies',
      'Zero third-party advertising SDKs or behavioral tracking brokers',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    index: '04.',
    title: 'Release Operations & Quality Assurance',
    subtitle: 'Staged Play Console verification & stability governance',
    description:
      'Shipping dependable software requires repeatable operational discipline. Mensch Inc validates every build through structured Internal and Closed testing tracks, measuring real-device stability before graduating to global release.',
    deliverables: [
      'Structured Internal, Closed, and Open testing track workflows',
      'Android Vitals cold-start, crash-free, and ANR profiling',
      'Pre-launch Google Play policy and accessibility compliance reviews',
      'Disciplined post-testing refinement loops prior to Production rollout',
    ],
    image: STUDIO_ASSETS.systemsVault,
    imageAlt: 'Precision matte black architectural steel facade with a recessed crimson red seam symbolizing system reliability',
    spanClass: 'lg:col-span-7',
  },
];

export const TECH_STACK_DOMAINS: TechStackDomain[] = [
  {
    id: 'mobile',
    label: 'Mobile & Android',
    headline: 'Native Android systems built for hardware longevity',
    description:
      'We standardize on modern Android architecture and compact packaging so applications stay fast on entry-level hardware and razor-sharp on flagship displays.',
    layers: [
      {
        name: 'Kotlin & Android SDK (API 26–35)',
        role: 'Core Application Runtime',
        rationale: 'Null-safe concurrency, structured coroutines, and full Android 15 compliance.',
      },
      {
        name: 'Android App Bundles (AAB)',
        role: 'Optimized Binary Delivery',
        rationale: 'ABI and screen-density splitting keeps download footprints lean across devices.',
      },
      {
        name: 'Storage Access Framework (SAF)',
        role: 'Scoped File Access',
        rationale: 'Reads only user-selected URIs without broad, intrusive legacy storage permissions.',
      },
      {
        name: 'Hardware Canvas & Tile Rendering',
        role: 'Graphics & Viewport Pipeline',
        rationale: 'Bounded LRU tile caches prevent out-of-memory crashes on dense multi-page documents.',
      },
    ],
  },
  {
    id: 'document',
    label: 'Document & Data Systems',
    headline: 'Deterministic local parsing & instant text intelligence',
    description:
      'Instead of shipping confidential PDFs to remote APIs, Mensch Inc engineers compact on-device parsing engines that extract structure, outlines, and search indexes in milliseconds.',
    layers: [
      {
        name: 'PDF 1.4 – 2.0 Structural Parser',
        role: 'Binary & Trailer Auditing',
        rationale: 'Inspects cross-reference tables, page trees, encryption flags, and Info dictionaries.',
      },
      {
        name: 'In-Memory Lexical Tokenizer',
        role: 'Search & Frequency Engine',
        rationale: 'Enables cross-page phrase lookup, reading-time estimation, and keyword density metrics.',
      },
      {
        name: 'Local-First Persistence Layer',
        role: 'Zero-Cloud State Ownership',
        rationale: 'Works reliably in air-gapped environments, flights, and restricted corporate networks.',
      },
      {
        name: 'Cryptographic Integrity Checks',
        role: 'File Verification Pipeline',
        rationale: 'Deterministic local checksums and read-only inspection prevent accidental file mutation.',
      },
    ],
  },
  {
    id: 'web',
    label: 'Frontend & Web Systems',
    headline: 'High-contrast executive web platforms & documentation',
    description:
      'Our web architecture follows the same minimalism as our mobile products: type-safe TypeScript, zero bloated runtime frameworks, and WCAG AA accessibility.',
    layers: [
      {
        name: 'TypeScript & React 19',
        role: 'Modular Component Architecture',
        rationale: 'Strict static typing catches integration regressions prior to deployment.',
      },
      {
        name: 'Vite & Tailwind CSS v4',
        role: 'Build & Design Token System',
        rationale: 'Sub-second production bundling with disciplined dark-surface tonal elevation.',
      },
      {
        name: 'Compositor-Only Motion',
        role: 'Interactive Polish',
        rationale: 'Animations restricted to transform and opacity with full reduced-motion compliance.',
      },
      {
        name: 'Static Edge & GitHub Pages CI',
        role: 'Zero-Ops Web Hosting',
        rationale: 'Automated HTTPS builds with verified Search Console ownership and standalone legal routes.',
      },
    ],
  },
  {
    id: 'devsecops',
    label: 'DevSecOps & Play Governance',
    headline: 'Repeatable release gates & compliance verification',
    description:
      'Top software organizations treat release engineering as a core product feature. Every build is signed, audited, and promoted through explicit Play Console stages.',
    layers: [
      {
        name: 'Google Play App Signing',
        role: 'Cryptographic Key Custody',
        rationale: 'Ensures verifiable APK/AAB signatures and protects release keys across app updates.',
      },
      {
        name: 'Staged Track Promotion',
        role: 'Internal -> Closed -> Production',
        rationale: 'Isolates regressions in early cohorts before exposing builds to public users.',
      },
      {
        name: 'Android Vitals Profiling',
        role: 'Runtime Stability Auditing',
        rationale: 'Tracks cold startup time, slow rendering frames, crashes, and ANR thresholds.',
      },
      {
        name: 'GitHub Actions Automation',
        role: 'Continuous Build Pipelines',
        rationale: 'Reproducible builds and strict TypeScript verification on every commit to main.',
      },
    ],
  },
];

export const SECTOR_SOLUTIONS: SectorSolution[] = [
  {
    index: '01.',
    sector: 'Legal & Compliance Review',
    challenge:
      'Counsel and contract analysts regularly review confidential multi-hundred-page agreements on mobile devices where cloud upload tools violate strict NDA policies.',
    architecture:
      'Local-first binary parsing, exact clause highlighting, and offline metadata inspection without external API relays.',
    outcome:
      'Zero external data exposure with rapid cross-page clause lookup during meetings and travel.',
  },
  {
    index: '02.',
    sector: 'Engineering & Field Operations',
    challenge:
      'Site engineers and infrastructure teams consult dense schematics, SOPs, and technical manuals inside low-connectivity plants or offline job sites.',
    architecture:
      'Hardware-accelerated vector zoom, bounded memory tile caching, and high-contrast dark mode ergonomics.',
    outcome:
      'Consistent sub-second responsiveness on heavy technical PDFs even without cellular reception.',
  },
  {
    index: '03.',
    sector: 'Research, Finance & Executive Teams',
    challenge:
      'Decision-makers audit quarterly filings, whitepapers, and academic dossiers under tight timelines while generic viewers obscure document structure.',
    architecture:
      'Automated section outline trees, word-density analytics, and clean plain-text citation extraction.',
    outcome:
      'Faster document triage and immediate structural visibility across complex reports.',
  },
];

export const PORTFOLIO_PRODUCTS: PortfolioProduct[] = [
  {
    id: 'one-document',
    name: 'One Document',
    category: 'active',
    stageLabel: 'Internal Testing · Active on Google Play Console',
    packageId: 'com.pdfanalyzer.pdf_viewer_analyzer',
    platform: 'Android (Google Play)',
    lastUpdated: '11 Dec 2026',
    summary:
      'Mensch Inc’s inaugural Android release: a fast, local-first PDF viewer and structural document analyzer engineered for crisp reading, instant text search, and metadata inspection without cloud uploads.',
    caseStudy: {
      challenge:
        'Conventional mobile PDF readers either choke on large technical manuals, clutter the viewport with ad banners, or upload confidential files to third-party servers for basic analysis.',
      architecture:
        'Engineered a native Android rendering pipeline with bounded viewport tile caching, asynchronous PDF header/page-tree inspection, and Storage Access Framework file scoping.',
      outcome:
        'Deployed to Google Play Internal testing on 11 Dec 2026 with 4 verified device first opens, 0 pending policy tasks, and 100% offline execution across tested handsets.',
    },
    details: [
      'High-speed native PDF page rendering with dark-mode ergonomics',
      'On-device structural metadata, word density, and outline analysis',
      'Zero-upload local privacy via Android system document picker',
      'Active internal verification cohort with 0 pending policy tasks',
    ],
    metrics: [
      { label: 'Release Track', value: 'Internal testing' },
      { label: 'Last Updated', value: '11 Dec 2026' },
      { label: 'Device First Opens (28d)', value: '4' },
      { label: 'Device Acquisitions (28d)', value: '—' },
      { label: 'Monthly Active Devices', value: '—' },
    ],
    image: STUDIO_ASSETS.oneDocumentPreview,
    imageAlt: 'Android smartphone showcasing One Document dark-mode PDF interface with crimson accents',
  },
  {
    id: 'mensch-notes',
    name: 'Mensch Ledger Notes',
    category: 'pipeline',
    stageLabel: 'Studio Pipeline · Architecture & Prototyping',
    packageId: 'Planned · Not yet submitted to Play Console',
    platform: 'Android (Planned)',
    lastUpdated: 'In Internal Research',
    summary:
      'An upcoming distraction-free, local Markdown and structured note workspace designed for engineers, executives, and researchers who prefer fast offline ownership over subscription cloud suites.',
    details: [
      'Plain-text portable storage format with instant local indexing',
      'High-contrast typography engineered for extended technical writing',
      'Zero account wall and full offline export control',
    ],
  },
  {
    id: 'mensch-verify',
    name: 'Mensch File Inspector',
    category: 'pipeline',
    stageLabel: 'Studio Pipeline · Concept & Feasibility',
    packageId: 'Planned · Not yet submitted to Play Console',
    platform: 'Android (Planned)',
    lastUpdated: 'Roadmap Concept',
    summary:
      'A lightweight utility suite for inspecting local file checksums, archive contents, and technical metadata directly on mobile devices without requiring desktop utilities.',
    details: [
      'SHA-256 and MD5 integrity checks computed locally on device',
      'Read-only inspection of document headers and archive manifests',
      'Designed around strict minimal-permission Android guidelines',
    ],
  },
];

export const ENGINEERING_BRIEFS: EngineeringBrief[] = [
  {
    id: 'cold-start-pdf',
    index: 'Brief 01',
    category: 'Mobile Performance',
    readTime: '4 min read',
    publishedDate: 'Dec 2026',
    title: 'Engineering Sub-600ms Cold Starts & Bounded Memory PDF Rendering on Android',
    abstract:
      'How viewport-first tile rasterization and lazy metadata parsing keep multi-hundred-page PDFs responsive on mid-range Android devices without out-of-memory crashes.',
    sections: [
      {
        heading: '1. Why Generic Mobile Viewers Stall',
        body: 'Many mobile PDF apps eagerly decode entire page buffers or load heavy cross-platform runtime bridges during launch. On 4 GB or 6 GB Android handsets, opening a 150-page technical schematic triggers aggressive garbage collection pauses, frame drops, or sudden OS process termination.',
      },
      {
        heading: '2. Bounded LRU Tile Caching',
        body: 'In One Document, rendering is strictly viewport-driven. Visible page tiles are rasterized first on background worker threads, stored inside a hard-capped LRU memory cache, and aggressively recycled during rapid fling gestures so peak memory never crosses safe device thresholds.',
      },
      {
        heading: '3. Asynchronous Structural Indexing',
        body: 'Document outline trees, header versions, and word-count analysis run asynchronously off the UI thread. Users begin reading page one immediately while structural analysis completes transparently in the background.',
      },
    ],
  },
  {
    id: 'local-first-privacy',
    index: 'Brief 02',
    category: 'Security & Privacy',
    readTime: '3 min read',
    publishedDate: 'Dec 2026',
    title: 'Zero-Upload Document Architecture: Replacing Cloud Lock-In with Scoped Local Processing',
    abstract:
      'Why confidential contracts, legal drafts, and engineering blueprints should never cross external network boundaries just to be searched or inspected.',
    sections: [
      {
        heading: '1. The Hidden Risk of Free Cloud Utilities',
        body: 'Numerous document utilities route user PDFs through remote cloud servers for simple search or metadata tasks, creating compliance exposure under corporate NDAs and data-sovereignty rules.',
      },
      {
        heading: '2. Android Storage Access Framework Discipline',
        body: 'Mensch Inc designs exclusively around Android’s Storage Access Framework (SAF). Applications request read access solely to the exact document URI chosen by the user—eliminating broad storage permissions and zeroing out network telemetry.',
      },
      {
        heading: '3. Auditability for Google Play Data Safety',
        body: 'Local-first architecture simplifies compliance: when zero user document bytes leave the device, Data Safety declarations remain clear, honest, and straightforward for both users and enterprise reviewers to verify.',
      },
    ],
  },
  {
    id: 'play-governance',
    index: 'Brief 03',
    category: 'Release Operations',
    readTime: '3 min read',
    publishedDate: 'Dec 2026',
    title: 'Staged Google Play Console Governance: From Internal Testing to Global Production',
    abstract:
      'A practical breakdown of Mensch Inc’s release discipline—combining Play App Signing, verified web ownership, and staged testing cohorts prior to public rollout.',
    sections: [
      {
        heading: '1. Internal Testing as an Engineering Gate',
        body: 'Before inviting external users, signed Android App Bundles are validated on Google Play’s Internal testing track. Every build is checked for cold-start timing, scoped URI resilience, and zero unresolved Play Console policy tasks.',
      },
      {
        heading: '2. Verified Web & Policy Infrastructure',
        body: 'Modern Google Play governance requires transparent publisher identity, verified website ownership through Google Search Console, and a permanent HTTPS Privacy Policy endpoint. Mensch Inc ships these compliance foundations before public release.',
      },
      {
        heading: '3. Closed Cohort Feedback & Production Graduation',
        body: 'By progressing deliberately from Internal testing through Closed cohorts into staged Production rollouts, Mensch Inc protects user trust and keeps Android Vitals metrics clean from day one.',
      },
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    index: '01.',
    title: 'Architecture & Technical Discovery',
    cadence: '2 – 4 Weeks · Fixed Scope',
    bestFor: 'Founders, CTOs, and teams validating a mobile or document software initiative.',
    summary:
      'A low-risk engineering blueprint phase that clarifies technical feasibility, data-privacy boundaries, performance budgets, and Google Play compliance before full build commitment.',
    deliverables: [
      'System architecture & offline data-flow specification',
      'Permission minimization & security boundary matrix',
      'Interactive UI/UX architecture blueprint & delivery schedule',
    ],
  },
  {
    index: '02.',
    title: 'Full-Cycle Product Engineering',
    cadence: 'Milestone-Based · End-to-End',
    bestFor: 'Organizations shipping a flagship Android utility, document tool, or companion web platform.',
    summary:
      'Complete design, native implementation, QA testing across device profiles, and Google Play Console release preparation executed directly by Mensch Inc.',
    deliverables: [
      'Production-ready signed Android App Bundle (AAB) or web platform',
      'Automated build pipelines & dark-mode accessibility verification',
      'Store listing, Data Safety, and standalone Privacy Policy setup',
    ],
  },
  {
    index: '03.',
    title: 'Dedicated Engineering Partnership',
    cadence: 'Ongoing Retainer · Continuous Delivery',
    bestFor: 'Product teams seeking reliable long-term Android maintenance, SDK upgrades, and feature velocity.',
    summary:
      'Direct collaboration with Mensch Inc for quarterly Android API migrations, performance profiling, stability hardening, and iterative roadmap releases.',
    deliverables: [
      'Annual Android SDK target upgrades & Play policy maintenance',
      'Android Vitals crash/ANR profiling and memory optimization',
      'Predictable sprint delivery with direct engineering communication',
    ],
  },
  {
    index: '04.',
    title: 'Privacy, Security & Play Readiness Audit',
    cadence: '1 – 2 Weeks · Focused Sprint',
    bestFor: 'Existing Android apps preparing for Google Play review or enterprise confidentiality standards.',
    summary:
      'Targeted refactoring to remove bloated SDKs, migrate legacy storage calls to Scoped Storage, and align privacy disclosures with Google Play Console requirements.',
    deliverables: [
      'Third-party SDK & permission surface reduction report',
      'Google Play Console Policy & Data Safety readiness audit',
      'Verified website ownership & HTTPS privacy infrastructure setup',
    ],
  },
];

export const CONSOLE_REGISTRY_ROWS = [
  { field: 'Developer / Company Name', value: 'Mensch Inc', note: 'Registered Google Play Console publisher' },
  { field: 'Account Classification', value: 'Personal account', note: 'Independent developer account structure' },
  { field: 'Platform Ecosystem', value: 'Android / Google Play', note: 'Native Android App Bundle distribution' },
  { field: 'Production Apps', value: '0 apps', note: 'Pre-production stage across studio catalog' },
  { field: 'Active Testing Application', value: 'One Document', note: 'Currently on Internal testing track' },
  { field: 'Active Package Name', value: 'com.pdfanalyzer.pdf_viewer_analyzer', note: 'Verified Android application ID', copyable: true },
  { field: 'Last Console Update', value: '11 Dec 2026', note: 'Most recent build deployment' },
  { field: 'Policy Tasks', value: '0 apps', note: 'Clean compliance standing, zero violations' },
  { field: 'Publishing Submissions', value: '0 apps', note: 'No pending review submissions' },
  { field: 'Device First Opens (28d)', value: '4', note: 'Initial internal testing activations' },
  { field: 'Device Acquisitions (28d)', value: '—', note: 'Tracked upon public store launch' },
  { field: 'Monthly Active Devices (28d)', value: '—', note: 'Awaiting public threshold volume' },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'specification',
    index: '01.',
    label: 'Specification',
    headline: 'Problem framing & lean technical architecture',
    summary:
      'Every Mensch Inc product begins with a strict scope blueprint. We define the core user problem, strip away unnecessary network dependencies, and establish hard performance and privacy constraints before writing UI code.',
    outputs: [
      'Scope & permission minimization matrix',
      'Offline data flow and memory budget plan',
      'High-contrast typography and interface wireframes',
    ],
    qualityGates: [
      'Confirm zero unnecessary third-party tracking SDKs',
      'Verify compatibility with Google Play Developer Program Policies',
    ],
  },
  {
    id: 'engineering',
    index: '02.',
    label: 'Engineering',
    headline: 'Native implementation & hardware-aware polish',
    summary:
      'Our engineering phase focuses on clean modular codebases, predictable state management, and responsive touch interactions. We profile cold start latency, scroll smoothness, and memory consumption early.',
    outputs: [
      'Signed Android App Bundle (AAB) release candidates',
      'Automated parser and edge-case test coverage',
      'Adaptive layouts across compact and large Android screens',
    ],
    qualityGates: [
      'Zero crash or ANR events under stress file benchmarks',
      'WCAG AA legibility across dark reading surfaces',
    ],
  },
  {
    id: 'testing',
    index: '03.',
    label: 'Play Testing',
    headline: 'Internal & Closed testing track verification',
    summary:
      'We deploy signed builds to Google Play Console Internal testing—as currently active for One Document (updated 11 Dec 2026)—followed by structured Closed testing cohorts to validate real-world stability across Android OEMs.',
    outputs: [
      'Play Console Internal testing distribution and device verification',
      'Structured bug triage from real-device tester cohorts',
      'Verified Privacy Policy and Google Play Data Safety declarations',
    ],
    qualityGates: [
      'Maintain 0 pending Policy tasks in Google Play Console',
      'Resolve all Pre-Launch Report warnings before promotion',
    ],
  },
  {
    id: 'production',
    index: '04.',
    label: 'Production',
    headline: 'Staged rollout & long-term platform stewardship',
    summary:
      'Once a product clears closed-track quality benchmarks, Mensch Inc initiates staged Google Play Production rollouts, continuously maintaining builds for upcoming Android OS versions and user feedback.',
    outputs: [
      'Staged production availability with live Android Vitals tracking',
      'Quarterly SDK target updates and security maintenance',
      'Direct developer support channels for users and partners',
    ],
    qualityGates: [
      'Sustained crash-free user session benchmarks',
      'Ongoing adherence to Google Play Developer Distribution Agreement',
    ],
  },
];

export const SECURITY_COMMITMENTS: SecurityCommitment[] = [
  {
    title: 'Cryptographic Build Integrity',
    detail: 'All Android App Bundles are signed via Google Play App Signing and verified prior to track promotion.',
  },
  {
    title: 'Zero Ad-Tech & Data Brokers',
    detail: 'Mensch Inc prohibits third-party behavioral ad SDKs, silent fingerprinting, and unauthorized background telemetry.',
  },
  {
    title: 'Client IP & NDA Discipline',
    detail: 'Custom software partnerships operate under clear intellectual property assignment, NDA protection, and clean source handoff.',
  },
  {
    title: 'Direct Developer Accountability',
    detail: 'Security disclosures, enterprise evaluations, and privacy inquiries route directly to menschsoftwaredeveloment@gmail.com.',
  },
];

export const COMPANY_FAQ = [
  {
    question: 'What differentiates Mensch Inc from typical mobile app studios?',
    answer:
      'Mensch Inc applies enterprise software discipline—local-first privacy, strict performance budgets, and transparent Play Console governance—to focused everyday Android utilities, avoiding ad clutter and forced cloud accounts.',
  },
  {
    question: 'Which products are currently active under Mensch Inc?',
    answer:
      'Our flagship release, One Document (com.pdfanalyzer.pdf_viewer_analyzer), is actively deployed on the Google Play Console Internal testing track (last updated 11 Dec 2026, with 4 verified device first opens). Additional offline utility software is currently in studio architecture.',
  },
  {
    question: 'How does Mensch Inc handle confidential user files and enterprise data safety?',
    answer:
      'Every core parsing and analysis routine is engineered to execute locally on the Android handset. Files are never uploaded to Mensch Inc servers, aligning cleanly with strict corporate confidentiality and Google Play Data Safety rules.',
  },
  {
    question: 'How can enterprises, partners, or testers contact Mensch Inc directly?',
    answer:
      'You can email our engineering desk directly at menschsoftwaredeveloment@gmail.com or submit a structured inquiry through the contact form on this page.',
  },
];

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    title: 'Corporate Privacy Policy — Mensch Inc',
    effectiveDate: 'Effective 11 December 2026',
    intro:
      'This Privacy Policy describes how Mensch Inc ("Mensch Inc", "we", "our") handles information across our official company website and Android applications published via Google Play Console, including One Document (com.pdfanalyzer.pdf_viewer_analyzer).',
    sections: [
      {
        heading: '1. Local-First Software Commitment',
        body: 'Mensch Inc builds utility applications designed to process user content locally on the user’s Android device. Documents, notes, and files opened inside our applications are not transmitted to or stored on Mensch Inc servers.',
      },
      {
        heading: '2. Minimal System Permissions',
        body: 'Our applications request only the specific Android permissions necessary for user-initiated actions, such as opening a selected file through Android’s Storage Access Framework.',
      },
      {
        heading: '3. Google Play Console Platform Metrics',
        body: 'For applications distributed via Google Play testing tracks or Play Store listings, Google Play Services provides aggregated, anonymized diagnostics (such as device first opens, acquisitions, and Android Vitals crash logs) to Mensch Inc strictly to improve application quality and stability.',
      },
      {
        heading: '4. Direct Inquiries & Testing Enrollment',
        body: 'Information submitted voluntarily via email to menschsoftwaredeveloment@gmail.com or through the Mensch Inc website contact form (name, email, inquiry message) is used solely to respond to your business inquiry, partnership request, or testing opt-in request.',
      },
      {
        heading: '5. Developer Governance Contact',
        body: 'Publisher: Mensch Inc (Personal Developer Account). Official Email: menschsoftwaredeveloment@gmail.com. For privacy requests, data inquiries, or Google Play compliance verification, write directly to our official developer email.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service — Mensch Inc',
    effectiveDate: 'Effective 11 December 2026',
    intro:
      'These Terms of Service govern access to the Mensch Inc company profile website and evaluation or use of software applications published by Mensch Inc on Google Play.',
    sections: [
      {
        heading: '1. Scope of Published Software',
        body: 'Mensch Inc develops independent mobile utilities and productivity applications. Software available via Google Play Internal or Closed testing tracks is provided as pre-release software subject to refinement prior to general Production launch.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'The Mensch Inc brand identity, website copy, original software source code, and application interfaces remain the intellectual property of Mensch Inc. Unauthorized redistribution of signed test packages outside Google Play is prohibited.',
      },
      {
        heading: '3. User Responsibility & Backups',
        body: 'Because Mensch Inc prioritizes on-device processing without cloud lock-in, users retain complete ownership and responsibility for backing up important files stored on their devices.',
      },
      {
        heading: '4. Contact & Notices',
        body: 'Formal notices, licensing questions, or legal correspondence regarding Mensch Inc software may be directed to menschsoftwaredeveloment@gmail.com.',
      },
    ],
  },
  distribution: {
    title: 'Google Play Developer Distribution Notice',
    effectiveDate: 'Updated 11 December 2026',
    intro:
      'Official publisher disclosure for Mensch Inc in alignment with the Google Play Developer Distribution Agreement.',
    sections: [
      {
        heading: '1. Registered Developer Identity',
        body: 'Developer Name: Mensch Inc | Account Type: Personal account | Platform: Google Play Console | Official Contact: menschsoftwaredeveloment@gmail.com.',
      },
      {
        heading: '2. Current Application Catalog Status',
        body: 'Active Track: Internal testing — One Document (com.pdfanalyzer.pdf_viewer_analyzer), last updated 11 Dec 2026. Production Apps: 0. Policy Tasks: 0. Publishing Submissions: 0.',
      },
      {
        heading: '3. Verified Distribution Integrity',
        body: 'All official Android applications from Mensch Inc are cryptographically signed and distributed exclusively via Google Play Console testing links and the Google Play Store.',
      },
    ],
  },
};

export interface PreviewSampleDocument {
  id: string;
  fileName: string;
  fileSize: string;
  pdfVersion: string;
  pageCount: number;
  wordCount: number;
  readTime: string;
  author: string;
  encrypted: string;
  outline: { section: string; page: number }[];
  excerpts: {
    page: number;
    heading: string;
    text: string;
  }[];
}

export const PREVIEW_SAMPLE_DOCUMENTS: PreviewSampleDocument[] = [
  {
    id: 'msa-contract',
    fileName: 'Enterprise_MSA_2026.pdf',
    fileSize: '428 KB',
    pdfVersion: 'PDF 1.7',
    pageCount: 18,
    wordCount: 4820,
    readTime: '19 min',
    author: 'Legal Operations',
    encrypted: 'None (Local Read-Only)',
    outline: [
      { section: '1. Scope of Engineering Services', page: 1 },
      { section: '2. Confidentiality & Local Data Handling', page: 4 },
      { section: '3. Intellectual Property Ownership', page: 9 },
      { section: '4. Delivery Milestones & Acceptance', page: 14 },
    ],
    excerpts: [
      {
        page: 1,
        heading: 'Section 1.2 — Deliverable Architecture',
        text: 'All mobile software artifacts delivered under this Master Services Agreement shall execute core document inspection locally on target Android devices without transmitting confidential payloads to third-party cloud relays.',
      },
      {
        page: 4,
        heading: 'Section 2.4 — Zero-Telemetry Mandate',
        text: 'No behavioral advertising SDKs, external tracking pixels, or silent background file indexing utilities may be bundled inside production or internal testing builds distributed under Client trademarks.',
      },
      {
        page: 9,
        heading: 'Section 3.1 — Clean Source Custody',
        text: 'Upon milestone verification and final settlement, full repository custody, build scripts, and cryptographic signing handoff instructions transfer cleanly to Client engineering leadership.',
      },
    ],
  },
  {
    id: 'android-spec',
    fileName: 'Android15_Tile_Engine_Spec.pdf',
    fileSize: '1.14 MB',
    pdfVersion: 'PDF 2.0',
    pageCount: 34,
    wordCount: 7340,
    readTime: '29 min',
    author: 'Mensch Inc Systems',
    encrypted: 'None (Verified Checksum)',
    outline: [
      { section: '1. Cold-Start Budget (< 600 ms)', page: 1 },
      { section: '2. Bounded LRU Tile Memory Cap', page: 8 },
      { section: '3. Storage Access Framework URIs', page: 19 },
      { section: '4. Android Vitals & ANR Guards', page: 28 },
    ],
    excerpts: [
      {
        page: 1,
        heading: '1.1 — Deterministic Launch Path',
        text: 'Startup initialization defers non-essential reflection and heavy index scans off the main UI thread so the first PDF viewport renders within 600 milliseconds on mid-tier Android hardware.',
      },
      {
        page: 8,
        heading: '2.3 — Viewport-First Rasterization',
        text: 'High-zoom vector schematics are sliced into bounded tiles managed by a fixed-cap LRU cache. Off-screen tiles are recycled immediately during fling gestures to eliminate OutOfMemoryError crashes.',
      },
      {
        page: 19,
        heading: '3.2 — Scoped URI Access',
        text: 'Every user file is opened strictly through Android system document pickers using temporary read grants, removing the need for broad external storage permissions.',
      },
    ],
  },
  {
    id: 'audit-dossier',
    fileName: 'Play_Data_Safety_Audit_2026.pdf',
    fileSize: '312 KB',
    pdfVersion: 'PDF 1.6',
    pageCount: 12,
    wordCount: 2910,
    readTime: '12 min',
    author: 'Release Governance',
    encrypted: 'None (Local Read-Only)',
    outline: [
      { section: '1. Publisher & Package Registry', page: 1 },
      { section: '2. Permission Surface Inventory', page: 3 },
      { section: '3. Network Payload Audit (0 KB)', page: 7 },
      { section: '4. Staged Rollout Checklist', page: 10 },
    ],
    excerpts: [
      {
        page: 1,
        heading: '1.1 — Verified Publisher Identity',
        text: 'Package com.pdfanalyzer.pdf_viewer_analyzer is signed through Google Play App Signing and deployed to Internal testing on 11 Dec 2026 with zero pending Play Console policy tasks.',
      },
      {
        page: 7,
        heading: '3.1 — Zero External Document Egress',
        text: 'Packet inspection across offline and connected test runs confirms 0 KB of user document data leaves the handset during viewing, keyword search, or structural outline generation.',
      },
      {
        page: 10,
        heading: '4.2 — Graduation Gate',
        text: 'Promotion from Internal testing to Closed cohorts requires clean Pre-Launch Report results, verified HTTPS privacy disclosures, and crash-free stability across API levels 26 through 35.',
      },
    ],
  },
];

export interface ChangelogEntry {
  date: string;
  phase: 'Shipped' | 'Verified' | 'Planned';
  title: string;
  detail: string;
  scope: string;
}

export const ENGINEERING_CHANGELOG: ChangelogEntry[] = [
  {
    date: '11 Dec 2026',
    phase: 'Shipped',
    title: 'One Document deployed to Google Play Internal Testing',
    detail:
      'Signed Android App Bundle (com.pdfanalyzer.pdf_viewer_analyzer) live on Internal testing with 4 verified device first opens and 0 policy tasks.',
    scope: 'Android Product',
  },
  {
    date: '12 Dec 2026',
    phase: 'Verified',
    title: 'Google Search Console ownership & HTTPS Privacy Policy verified',
    detail:
      'Official Mensch Inc company profile verified for Google Play Console compliance with a dedicated standalone privacy policy endpoint and structured SEO metadata.',
    scope: 'Compliance & Web',
  },
  {
    date: 'Q1 2027',
    phase: 'Planned',
    title: 'Closed Testing Cohort & Android Vitals pre-production profiling',
    detail:
      'Expanding One Document tester cohorts across diverse Android OEMs to benchmark cold-start latency, large-file memory stability, and dark-mode ergonomics.',
    scope: 'Release Operations',
  },
  {
    date: 'Q2 2027',
    phase: 'Planned',
    title: 'One Document Production rollout & Mensch Ledger Notes alpha',
    detail:
      'Staged Google Play Production launch for One Document alongside initial architecture builds for Mensch Ledger Notes, our offline Markdown utility.',
    scope: 'Studio Roadmap',
  },
];

export const STUDIO_MANIFESTO = {
  eyebrow: 'Studio Note & Engineering Culture',
  headline: 'Built for people who expect software to be fast, quiet, and respectful.',
  paragraphs: [
    'Too many everyday mobile tools trade user privacy and device speed for ad networks, mandatory sign-ins, and sluggish web wrappers. Mensch Inc was founded in 2026 on the opposite premise: independent engineering studios can deliver the same architectural discipline found in top enterprise software—without bloat or surveillance.',
    'Every build we ship—starting with One Document on Google Play—follows three non-negotiable standards: execute core work locally on the user’s hardware, keep interfaces calm and legible in high-contrast dark surfaces, and publish with transparent, auditable release governance.',
  ],
  commitments: [
    {
      label: 'Direct Engineering Access',
      value: 'Work directly with the builders—no account-manager layers or outsourced handoffs.',
    },
    {
      label: 'Open Testing & Partnerships',
      value: 'We welcome early Android testers, enterprise pilot partners, and technical collaborations.',
    },
    {
      label: 'Long-Term Stewardship',
      value: 'Focused catalog maintained across annual Android SDK upgrades rather than disposable apps.',
    },
  ],
} as const;

