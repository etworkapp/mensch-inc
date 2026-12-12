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

export interface PortfolioProduct {
  id: string;
  name: string;
  category: 'active' | 'pipeline';
  stageLabel: string;
  packageId: string;
  platform: string;
  lastUpdated: string;
  summary: string;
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
    title: 'Scoped Android Storage',
    detail: 'User documents are accessed strictly through explicit OS pickers with read-bounded permissions.',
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
