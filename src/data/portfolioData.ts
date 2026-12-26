import redmiWorkspaceImg from '../assets/images/redmi_workspace_coding_1798323318191.jpg';
import aiArchitectureImg from '../assets/images/ai_architecture_visual_1798323317453.jpg';
import planetaryInterfaceImg from '../assets/images/planetary_interface_3d_1798323318335.jpg';
import quantumCircuitImg from '../assets/images/quantum_circuit_art_1798323317841.jpg';
import nepalTechImg from '../assets/images/nepal_tech_innovation_1798323319081.jpg';
import mallikEcosystemImg from '../assets/images/mallik_ecosystem_hub_1798323319766.jpg';

export type ProjectStatus = 'Live' | 'Open Source' | 'Concept / Planned';
export type MissionStatus = 'Planned' | 'In Progress' | 'Completed';
export type PerformanceMode = 'balanced' | 'redmi-saver' | 'static-2d';

export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  category: 'AI & Education' | 'Humanity & Community' | 'Sustainability' | 'Research & Frontier' | 'Agriculture';
  description: string;
  detailNote: string;
  technologies: string[];
  status: ProjectStatus;
  externalUrl?: string;
  image?: string;
  accentColor: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number;
  planetSize: number;
  visualType: 'image' | 'typography' | 'blueprint' | 'orbit';
}

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  summary: string;
  mobileTool: string;
  screenLine1: string;
  screenLine2: string;
  screenLine3: string;
}

export interface DisciplineItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  targetSection: string;
  image?: string;
  motif: 'neural' | 'engineering' | 'spatial' | 'humanity';
}

export interface ResearchItem {
  id: string;
  area: string;
  title: string;
  classification: 'Active Study' | 'Experimental Concept' | 'Planned Research';
  summary: string;
}

export interface EcosystemNode {
  id: string;
  label: string;
  role: string;
  description: string;
  x: number;
  y: number;
  link?: string;
  linkLabel?: string;
}

export interface MissionItem {
  id: string;
  track: string;
  title: string;
  status: MissionStatus;
  horizon: string;
  notes: string;
}

export interface GalleryItem {
  id: string;
  number: string;
  title: string;
  subject: string;
  caption: string;
  image?: string;
  customArt?: 'redmi-studio' | 'python-dev' | 'open-source';
  aspectClass: string;
}

export const GENERATED_MEDIA = {
  redmiWorkspaceImg,
  aiArchitectureImg,
  planetaryInterfaceImg,
  quantumCircuitImg,
  nepalTechImg,
  mallikEcosystemImg,
};

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Think independently',
    detail: 'Question inherited assumptions before writing the first line of code.',
  },
  {
    index: '02',
    title: 'Research carefully',
    detail: 'Read primary documentation, inspect constraints, and map real user problems.',
  },
  {
    index: '03',
    title: 'Build practically',
    detail: 'Ship focused, lightweight software that runs cleanly on accessible devices.',
  },
  {
    index: '04',
    title: 'Test continuously',
    detail: 'Verify layouts, performance, and offline reliability directly on Android hardware.',
  },
  {
    index: '05',
    title: 'Improve consistently',
    detail: 'Refine architecture and accessibility across every iteration without shortcuts.',
  },
  {
    index: '06',
    title: 'Create for humanity',
    detail: 'Direct AI, open source, and 3D interfaces toward education, ecology, and community.',
  },
];

export const REDMI_TOOLS = [
  { name: 'Termux', category: 'Linux shell' },
  { name: 'Pydroid 3', category: 'Python IDE' },
  { name: 'Acode', category: 'Code editor' },
  { name: 'Git', category: 'Version control' },
  { name: 'GitHub CLI', category: 'Repo workflow' },
  { name: 'Google AI Studio', category: 'AI prototyping' },
  { name: 'Gemini', category: 'Reasoning & code' },
  { name: 'Ollama', category: 'Local LLM study' },
  { name: 'Vercel CLI', category: 'Web deployment' },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'idea',
    step: '01',
    label: 'Idea',
    summary: 'Start from an observed human or community problem worth solving rather than chasing hype.',
    mobileTool: 'Notes & Voice Capture',
    screenLine1: 'P > S = SUCCESS',
    screenLine2: 'Problem statement captured',
    screenLine3: 'Scope: mobile-first impact',
  },
  {
    id: 'research',
    step: '02',
    label: 'Research',
    summary: 'Explore technical references, open-source patterns, and AI capabilities right from the browser.',
    mobileTool: 'Google AI Studio · Gemini',
    screenLine1: 'SEARCH & SYNTHESIS',
    screenLine2: 'Inspecting docs & constraints',
    screenLine3: 'Target: Redmi 12 · Android 13',
  },
  {
    id: 'design',
    step: '03',
    label: 'Design',
    summary: 'Sketch editorial structure, typographic hierarchy, and low-poly 3D geometry budgets.',
    mobileTool: 'Wireframes & Design Tokens',
    screenLine1: 'SYSTEM LAYOUT',
    screenLine2: 'Obsidian · Paper · Blue',
    screenLine3: 'Touch targets >= 44px',
  },
  {
    id: 'code',
    step: '04',
    label: 'Code',
    summary: 'Author React, TypeScript, Python, and Three.js modules directly on the pocket screen.',
    mobileTool: 'Acode · Pydroid 3 · Termux',
    screenLine1: 'src/scene/buildWorld.ts',
    screenLine2: 'const dpr = Math.min(2, px)',
    screenLine3: 'Write clean modular code',
  },
  {
    id: 'test',
    step: '05',
    label: 'Test',
    summary: 'Validate responsive reflow, touch orbits, and pure logic checks before shipping.',
    mobileTool: 'Termux · Mobile Chromium',
    screenLine1: 'VERIFICATION RUN',
    screenLine2: 'Logic & layout checks',
    screenLine3: 'Fallback mode verified',
  },
  {
    id: 'debug',
    step: '06',
    label: 'Debug',
    summary: 'Inspect console errors, reduce memory overhead, and simplify heavy draw calls.',
    mobileTool: 'Termux · Git diff',
    screenLine1: 'OPTIMIZE & FIX',
    screenLine2: 'Adaptive geometry active',
    screenLine3: 'Zero leaked WebGL buffers',
  },
  {
    id: 'build',
    step: '07',
    label: 'Build',
    summary: 'Bundle assets, service worker caches, and compressed imagery for fast mobile loading.',
    mobileTool: 'Vite · PWA Builder',
    screenLine1: 'PRODUCTION BUNDLE',
    screenLine2: 'Chunk split & precache',
    screenLine3: 'Offline shell ready',
  },
  {
    id: 'deploy',
    step: '08',
    label: 'Deploy',
    summary: 'Commit with Git, push via GitHub CLI, and publish accessible web apps globally.',
    mobileTool: 'Git · GitHub CLI · Vercel CLI',
    screenLine1: 'SHIPPED LIVE',
    screenLine2: 'Repository synchronized',
    screenLine3: 'THINK = DO.',
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: '01',
    title: 'Artificial Intelligence',
    subtitle: 'Applied systems & reasoning',
    description: 'AI applications, intelligent agents, local LLM exploration, and practical automation workflows designed around real everyday utility.',
    capabilities: ['AI applications', 'Intelligent agents', 'Local LLMs', 'Automation workflows'],
    targetSection: '#projects',
    image: aiArchitectureImg,
    motif: 'neural',
  },
  {
    index: '02',
    title: 'Software Engineering',
    subtitle: 'Mobile-first architecture',
    description: 'Progressive Web Apps, Python tooling, JavaScript and TypeScript frontends built with strict attention to clarity and low-bandwidth resilience.',
    capabilities: ['Progressive Web Apps', 'Python scripting', 'JavaScript & TypeScript', 'Mobile-first systems'],
    targetSection: '#redmi-studio',
    image: redmiWorkspaceImg,
    motif: 'engineering',
  },
  {
    index: '03',
    title: '3D Digital Architecture',
    subtitle: 'Spatial web interfaces',
    description: 'Interactive Three.js and WebGL scenes optimized for smartphone GPUs, complete with graceful 2D fallbacks and accessible controls.',
    capabilities: ['Three.js & WebGL', 'Interactive visualization', 'Adaptive rendering', 'Immersive interfaces'],
    targetSection: '#projects',
    image: planetaryInterfaceImg,
    motif: 'spatial',
  },
  {
    index: '04',
    title: 'Humanity Innovation',
    subtitle: 'Purpose-driven open source',
    description: 'Accessible technology focused on education, sustainable systems, agriculture exploration, and community knowledge across Nepal and beyond.',
    capabilities: ['Education initiatives', 'Agriculture concepts', 'Sustainability', 'Open-source collaboration'],
    targetSection: '#ecosystem',
    image: nepalTechImg,
    motif: 'humanity',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sikshya-global-ai',
    name: 'Sikshya Global AI',
    shortName: 'Sikshya AI',
    category: 'AI & Education',
    description: 'An AI-oriented educational web initiative published under the Mallik Group ecosystem.',
    detailNote: 'Public web deployment listed at sikshya-ai-global.netlify.app. No unverified user metrics or internal claims are listed here.',
    technologies: ['AI Application', 'Web App', 'Education'],
    status: 'Live',
    externalUrl: 'https://sikshya-ai-global.netlify.app',
    image: aiArchitectureImg,
    accentColor: '#3B82F6',
    orbitRadius: 3.1,
    orbitSpeed: 0.24,
    orbitOffset: 0.3,
    planetSize: 0.42,
    visualType: 'image',
  },
  {
    id: 'humanity-nepal-ai',
    name: 'Humanity Nepal AI',
    shortName: 'Humanity NP',
    category: 'Humanity & Community',
    description: 'A humanity-first digital initiative connecting AI exploration with Nepal-centered community vision.',
    detailNote: 'Public web deployment listed at humanity-nepal-ai.vercel.app. Visit the live link to inspect the current build directly.',
    technologies: ['AI Web App', 'Community Focus', 'Vercel'],
    status: 'Live',
    externalUrl: 'https://humanity-nepal-ai.vercel.app',
    image: nepalTechImg,
    accentColor: '#60A5FA',
    orbitRadius: 4.1,
    orbitSpeed: 0.19,
    orbitOffset: 1.4,
    planetSize: 0.46,
    visualType: 'image',
  },
  {
    id: 'ecothread',
    name: 'EcoThread',
    shortName: 'EcoThread',
    category: 'Sustainability',
    description: 'An open-source repository under Mallikgroup-for-Humanity exploring sustainability-focused software.',
    detailNote: 'Source code and documentation are hosted openly on GitHub under the Mallikgroup-for-Humanity organization.',
    technologies: ['Open Source', 'GitHub', 'Sustainability'],
    status: 'Open Source',
    externalUrl: 'https://github.com/Mallikgroup-for-Humanity/EcoThread',
    image: mallikEcosystemImg,
    accentColor: '#8B5CF6',
    orbitRadius: 5.05,
    orbitSpeed: 0.15,
    orbitOffset: 2.55,
    planetSize: 0.38,
    visualType: 'image',
  },
  {
    id: 'everest-origin',
    name: 'Everest Origin',
    shortName: 'Everest Origin',
    category: 'Humanity & Community',
    description: 'A web presence connected to the broader Nepal-inspired innovation portfolio.',
    detailNote: 'External domain referenced as everestorgin.ai. Review live destination directly for current release status.',
    technologies: ['Web Platform', 'Brand & Origin', 'AI Domain'],
    status: 'Live',
    externalUrl: 'https://everestorgin.ai',
    image: planetaryInterfaceImg,
    accentColor: '#A78BFA',
    orbitRadius: 6.0,
    orbitSpeed: 0.12,
    orbitOffset: 3.7,
    planetSize: 0.4,
    visualType: 'image',
  },
  {
    id: 'nepalcode-quantum-hub',
    name: 'NepalCode Quantum Hub',
    shortName: 'Quantum Hub',
    category: 'Research & Frontier',
    description: 'Concept and planned research initiative focused on making quantum computing concepts approachable.',
    detailNote: 'Labeled transparently as Concept / Planned. No external production URL or published benchmark is claimed.',
    technologies: ['Quantum Concepts', 'Educational Research', 'Planned'],
    status: 'Concept / Planned',
    image: quantumCircuitImg,
    accentColor: '#7C3AED',
    orbitRadius: 6.95,
    orbitSpeed: 0.095,
    orbitOffset: 4.85,
    planetSize: 0.35,
    visualType: 'image',
  },
  {
    id: 'marinesat-orbit',
    name: 'MarineSat Orbit',
    shortName: 'MarineSat',
    category: 'Research & Frontier',
    description: 'Concept exploration around orbital visualization, spatial telemetry interfaces, and earth observation ideas.',
    detailNote: 'Labeled transparently as Concept / Planned. Presented as a design and research direction without invented satellite feeds.',
    technologies: ['3D Orbit Concepts', 'Spatial UI', 'Planned'],
    status: 'Concept / Planned',
    accentColor: '#2563EB',
    orbitRadius: 7.85,
    orbitSpeed: 0.08,
    orbitOffset: 5.7,
    planetSize: 0.34,
    visualType: 'orbit',
  },
  {
    id: 'agrimind-ai',
    name: 'AgriMind AI',
    shortName: 'AgriMind AI',
    category: 'Agriculture',
    description: 'Planned concept exploring practical AI tools to support agricultural awareness and accessible guidance.',
    detailNote: 'Labeled transparently as Concept / Planned. No fabricated farm metrics or deployment links are listed.',
    technologies: ['Applied AI Concept', 'Agriculture', 'Planned'],
    status: 'Concept / Planned',
    accentColor: '#4F46E5',
    orbitRadius: 8.75,
    orbitSpeed: 0.068,
    orbitOffset: 0.9,
    planetSize: 0.33,
    visualType: 'blueprint',
  },
];

export const RESEARCH_INTERESTS: ResearchItem[] = [
  {
    id: 'ai-research',
    area: 'AI Research',
    title: 'Lightweight reasoning interfaces for mobile builders',
    classification: 'Active Study',
    summary: 'Exploring how small-footprint web clients and local LLM experiments can remain useful on everyday Android devices.',
  },
  {
    id: 'quantum-computing',
    area: 'Quantum Computing',
    title: 'Visual intuition for qubits and circuit diagrams',
    classification: 'Planned Research',
    summary: 'Early notes toward turning abstract quantum gates into clear interactive visual explanations for learners in Nepal.',
  },
  {
    id: '3d-graphics',
    area: '3D Graphics',
    title: 'Adaptive WebGL rendering under tight memory limits',
    classification: 'Active Study',
    summary: 'Techniques including low-poly instancing, pixel-ratio capping, on-demand frames, and reliable 2D fallback paths.',
  },
  {
    id: 'sustainable-software',
    area: 'Sustainable Software',
    title: 'Energy-aware frontend bundles and offline resilience',
    classification: 'Experimental Concept',
    summary: 'Reducing unnecessary runtime work so applications load rapidly over slower connections and extend battery life.',
  },
  {
    id: 'mobile-first-engineering',
    area: 'Mobile-First Engineering',
    title: 'Full development workflows from a single Android handset',
    classification: 'Active Study',
    summary: 'Documenting practical Termux, Acode, Pydroid 3, Git, and CLI deployment patterns without desktop workstations.',
  },
  {
    id: 'intelligent-automation',
    area: 'Intelligent Automation',
    title: 'Human-in-the-loop tooling for learning and publishing',
    classification: 'Experimental Concept',
    summary: 'Designing transparent small automations that assist research and iteration while keeping humans in control.',
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'ai-research',
    label: 'AI Research',
    role: 'Applied exploration',
    description: 'Prototyping practical AI workflows with Google AI Studio, Gemini, and local LLM study.',
    x: 500,
    y: 92,
  },
  {
    id: 'education',
    label: 'Education',
    role: 'Accessible learning',
    description: 'Connected to Sikshya Global AI and efforts to make technical concepts clearer and more open.',
    x: 790,
    y: 185,
    link: 'https://sikshya-ai-global.netlify.app',
    linkLabel: 'Visit Sikshya Global AI',
  },
  {
    id: 'software-dev',
    label: 'Software Dev',
    role: 'Open engineering',
    description: 'Mobile-first web apps, PWAs, Python scripts, and public repositories hosted on GitHub.',
    x: 840,
    y: 382,
    link: 'https://github.com/Mallikgroup-for-Humanity',
    linkLabel: 'Open GitHub Org',
  },
  {
    id: 'agriculture',
    label: 'Agriculture',
    role: 'Planned domain',
    description: 'Concept focus around AgriMind AI and practical digital literacy for agricultural communities.',
    x: 680,
    y: 528,
  },
  {
    id: 'sustainability',
    label: 'Sustainability',
    role: 'Open source',
    description: 'Connected to EcoThread and lightweight engineering habits that respect device and energy limits.',
    x: 320,
    y: 528,
    link: 'https://github.com/Mallikgroup-for-Humanity/EcoThread',
    linkLabel: 'View EcoThread Repo',
  },
  {
    id: 'community',
    label: 'Community',
    role: 'Humanity focus',
    description: 'Anchored by Humanity Nepal AI and collaborative problem solving for local and global needs.',
    x: 160,
    y: 382,
    link: 'https://humanity-nepal-ai.vercel.app',
    linkLabel: 'Visit Humanity Nepal AI',
  },
  {
    id: 'global-innovation',
    label: 'Global Innovation',
    role: 'Cross-border vision',
    description: 'Connecting independent builders, open knowledge, and calm digital craft from Nepal to the world.',
    x: 210,
    y: 185,
    link: 'https://mallik-group-humanity.vercel.app',
    linkLabel: 'Visit Mallik Group',
  },
];

export const WRAPPED_2026 = [
  { label: 'Applications', value: 8, suffix: '', decimals: 0, note: 'Built & explored in 2026' },
  { label: 'Tokens processed', value: 956.4, suffix: 'K', decimals: 1, note: 'Historical AI Studio usage' },
  { label: 'Prompts authored', value: 38, suffix: '', decimals: 0, note: 'Iterative build sessions' },
];

export const WRAPPED_INTEGRATIONS = ['Gemini API', 'Firestore', 'GitHub', 'Maps'];

export const MISSION_CONTROL_2027: MissionItem[] = [
  {
    id: 'mc-portfolio-3d',
    track: '3D Portfolio',
    title: 'Interactive 3D portfolio optimized for Redmi 12',
    status: 'Completed',
    horizon: '2026–2027',
    notes: 'Delivered with Three.js scenes, adaptive performance modes, WebGL fallback, and PWA shell.',
  },
  {
    id: 'mc-project-dev',
    track: 'Project Development',
    title: 'Maintain live web apps & open repositories',
    status: 'In Progress',
    horizon: 'Ongoing',
    notes: 'Iterating on Sikshya Global AI, Humanity Nepal AI, and EcoThread public releases.',
  },
  {
    id: 'mc-docs',
    track: 'Documentation',
    title: 'Mobile-first development workflow guides',
    status: 'In Progress',
    horizon: 'Q1 2027',
    notes: 'Structuring reproducible notes for Termux, Acode, Pydroid 3, Git, and deployment from Android.',
  },
  {
    id: 'mc-oss',
    track: 'Open Source',
    title: 'Grow Mallikgroup-for-Humanity repositories',
    status: 'Planned',
    horizon: '2027',
    notes: 'Prepare contributor-ready READMEs, issue templates, and modular educational starters.',
  },
  {
    id: 'mc-ai',
    track: 'AI Innovation',
    title: 'Explore local LLM and practical agent workflows',
    status: 'In Progress',
    horizon: '2027',
    notes: 'Testing lightweight experimentation patterns alongside cloud prototyping tools.',
  },
  {
    id: 'mc-humanity',
    track: 'Humanity-First Tech',
    title: 'Scope AgriMind AI and Quantum Hub learning modules',
    status: 'Planned',
    horizon: '2027',
    notes: 'Move planned concepts from early notes into validated problem definitions before building.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    number: '01',
    title: 'Mobile Coding Workspace',
    subject: 'Workspace study',
    caption: 'Quiet matte-black hardware study representing focused software development away from desktop setups.',
    image: redmiWorkspaceImg,
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'g-2',
    number: '02',
    title: 'Redmi 12 Development Studio',
    subject: 'Device specification',
    caption: 'Editorial schematic highlighting model 23077RABDC running Android 13 with Termux, Acode, and Pydroid 3.',
    customArt: 'redmi-studio',
    aspectClass: 'md:col-span-3 aspect-[4/3]',
  },
  {
    id: 'g-3',
    number: '03',
    title: 'AI Architecture Visualization',
    subject: 'Abstract systems',
    caption: 'Translucent smoked glass and lattice geometry interpreting structured reasoning pipelines.',
    image: aiArchitectureImg,
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'g-4',
    number: '04',
    title: 'Interactive 3D Planetary Interface',
    subject: 'Spatial design',
    caption: 'Sculpted obsidian sphere and precision orbital rings echoing the portfolio’s live WebGL hero.',
    image: planetaryInterfaceImg,
    aspectClass: 'md:col-span-7 aspect-[16/9]',
  },
  {
    id: 'g-5',
    number: '05',
    title: 'Python Development',
    subject: 'Typographic study',
    caption: 'Editorial terminal motif representing scripting, automation, and logic prototyping in Pydroid 3.',
    customArt: 'python-dev',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'g-6',
    number: '06',
    title: 'Open-Source Engineering',
    subject: 'Version graph',
    caption: 'Branch-and-merge geometric study symbolizing collaborative repositories under Mallikgroup-for-Humanity.',
    customArt: 'open-source',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'g-7',
    number: '07',
    title: 'Quantum Circuit Visualization',
    subject: 'Optical study',
    caption: 'Dark silicon wafer and sapphire trace paths illustrating long-term interest in quantum computing.',
    image: quantumCircuitImg,
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'g-8',
    number: '08',
    title: 'Nepal-Inspired Tech Innovation',
    subject: 'Origin & horizon',
    caption: 'Twilight Himalayan ridge study connecting calm atmospheric craft with humanity-first ambition.',
    image: nepalTechImg,
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'g-9',
    number: '09',
    title: 'Mallik Group Digital Ecosystem',
    subject: 'Orbital network',
    caption: 'Concentric brushed steel sculpture representing interconnected initiatives across AI, education, and ecology.',
    image: mallikEcosystemImg,
    aspectClass: 'md:col-span-12 aspect-[16/7]',
  },
];

export const VERIFIED_LINKS = {
  githubProfile: 'https://github.com/nirajmallik143-hub',
  mallikGroupSite: 'https://mallik-group-humanity.vercel.app',
  mallikGroupGithub: 'https://github.com/Mallikgroup-for-Humanity',
  portfolio2026: 'https://nirajmallik143-hub.github.io/mallik-portfolio-2026/',
};
