export type PillarId = 'communities' | 'qa' | 'live' | 'ai';

export interface CounterStat {
  target: number;
  suffix: string;
  label: string;
}

export interface ShowcasePillar {
  id: PillarId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  highlights: string[];
  ctaLabel: string;
}

export interface ReleaseTile {
  step: string;
  name: string;
  status: string;
  chips: string[];
  featured?: boolean;
}

export const MARQUEE_TOPICS: string[] = [
  'Interest Communities',
  'Structured Q&A',
  'ASP.NET Core',
  'Angular 19',
  'SQL Server',
  'Real-Time Chat',
  'WebRTC Live Sessions',
  'Context-Aware AI',
  'RAG Citations',
  'Verified Experts',
  'Reputation Ledger',
  'System Design',
];

export const IMPACT_STATS: CounterStat[] = [
  { target: 18, suffix: '+', label: 'Core Modules' },
  { target: 4, suffix: '', label: 'Scoped Roles' },
  { target: 3, suffix: '', label: 'Privacy Modes' },
  { target: 3, suffix: '', label: 'Release Phases' },
];

export const SHOWCASE_PILLARS: ShowcasePillar[] = [
  {
    id: 'communities',
    tabLabel: 'Communities',
    eyebrow: 'Release 1 · Core',
    title: 'Spaces Built for Focus',
    tagline: 'Public, restricted, and private communities with rules and role-scoped moderation.',
    image: '/images/team-studio.jpg',
    highlights: ['Interest-based discovery', 'Join request approvals', 'Owner & moderator controls'],
    ctaLabel: 'Explore Communities',
  },
  {
    id: 'qa',
    tabLabel: 'Structured Q&A',
    eyebrow: 'Release 1 · Knowledge',
    title: 'Answers That Last',
    tagline: 'Tagged questions, code snippets, voting, and accepted solutions that earn reputation.',
    image: '/images/hero-bg.jpg',
    highlights: ['One accepted answer', 'Saved collections', 'Verified Expert badges'],
    ctaLabel: 'Join the Discussion',
  },
  {
    id: 'live',
    tabLabel: 'Chat & Live',
    eyebrow: 'Release 2 · Real-Time',
    title: 'Talk Beyond Text',
    tagline: 'Real-time chat, WebRTC calls, screen sharing, and scheduled live sessions.',
    image: '/images/live-session.jpg',
    highlights: ['1:1 & group chat', 'Audio/video calling', 'Hosted live sessions'],
    ctaLabel: 'Go Live Together',
  },
  {
    id: 'ai',
    tabLabel: 'AI & RAG',
    eyebrow: 'Release 3 · Intelligence',
    title: 'Answers Grounded in Context',
    tagline: 'Ask questions, summarize threads, and generate roadmaps with authorized citations.',
    image: '/images/ai-core.jpg',
    highlights: ['Source-cited RAG', 'Discussion summaries', 'Learning roadmaps'],
    ctaLabel: 'Discover AI Assistant',
  },
];

export const RELEASE_TILES: ReleaseTile[] = [
  {
    step: '01',
    name: 'Core Connectify',
    status: 'Foundation',
    chips: ['Profiles', 'Communities', 'Q&A'],
  },
  {
    step: '02',
    name: 'Connectify Live',
    status: 'Real-Time',
    chips: ['Chat', 'WebRTC Calls', 'Sessions'],
    featured: true,
  },
  {
    step: '03',
    name: 'Connectify AI',
    status: 'Intelligent',
    chips: ['RAG Search', 'Summaries', 'Roadmaps'],
  },
];
