export type ExploreType = 'all' | 'qa' | 'post' | 'live' | 'expert';

export interface ExploreVisualItem {
  id: string;
  type: Exclude<ExploreType, 'all'>;
  title: string;
  meta: string;
  badge: string;
  image: string;
  liveDot?: boolean;
  tone?: 'violet' | 'green' | 'amber' | 'red';
  spanWide?: boolean;
}

export interface CommunityVisualItem {
  slug: string;
  name: string;
  topic: string;
  privacy: 'Public' | 'Restricted' | 'Private';
  members: string;
  image: string;
}

export interface StoryFrame {
  step: string;
  title: string;
  caption: string;
  chips: string[];
  image: string;
  reverse?: boolean;
}

export const EXPLORE_VISUAL_ITEMS: ExploreVisualItem[] = [
  {
    id: 'qa-1',
    type: 'qa',
    title: 'Scoped DI Inside SignalR Hubs',
    meta: '42 votes · Solved',
    badge: 'Accepted Q&A',
    image: '/images/hero-bg.jpg',
    tone: 'green',
    spanWide: true,
  },
  {
    id: 'live-1',
    type: 'live',
    title: 'RAG Pipelines Live Review',
    meta: '38 joined · Fri 7 PM',
    badge: 'Live Soon',
    image: '/images/live-session.jpg',
    liveDot: true,
    tone: 'red',
  },
  {
    id: 'post-1',
    type: 'post',
    title: 'Angular 19 Signals Checklist',
    meta: '128 likes',
    badge: 'Showcase',
    image: '/images/team-studio.jpg',
    tone: 'violet',
  },
  {
    id: 'expert-1',
    type: 'expert',
    title: 'Neha Verma',
    meta: '1,840 rep · .NET & AI',
    badge: 'Verified Expert',
    image: '/images/ai-core.jpg',
    tone: 'amber',
    spanWide: true,
  },
  {
    id: 'qa-2',
    type: 'qa',
    title: 'SQL Server Feed Index Tuning',
    meta: '29 votes · Solved',
    badge: 'Accepted Q&A',
    image: '/images/ai-core.jpg',
    tone: 'green',
  },
  {
    id: 'post-2',
    type: 'post',
    title: 'WebRTC Mesh vs SFU Guide',
    meta: '94 likes',
    badge: 'Resource',
    image: '/images/hero-bg.jpg',
    tone: 'violet',
  },
];

export const VISUAL_COMMUNITIES: CommunityVisualItem[] = [
  {
    slug: 'dotnet-arch',
    name: '.NET Architecture',
    topic: 'C# · ASP.NET Core',
    privacy: 'Public',
    members: '4.2k',
    image: '/images/hero-bg.jpg',
  },
  {
    slug: 'angular-builders',
    name: 'Angular 19 Builders',
    topic: 'Signals · UI Craft',
    privacy: 'Public',
    members: '3.8k',
    image: '/images/team-studio.jpg',
  },
  {
    slug: 'applied-rag',
    name: 'Applied RAG & AI',
    topic: 'Embeddings · LLM',
    privacy: 'Public',
    members: '2.9k',
    image: '/images/ai-core.jpg',
  },
  {
    slug: 'sql-tuning',
    name: 'SQL Tuning Lab',
    topic: 'Indexes · Queries',
    privacy: 'Restricted',
    members: '2.1k',
    image: '/images/hero-bg.jpg',
  },
  {
    slug: 'webrtc-guild',
    name: 'WebRTC Live Guild',
    topic: 'SignalR · Video',
    privacy: 'Private',
    members: '1.4k',
    image: '/images/live-session.jpg',
  },
  {
    slug: 'mentorship',
    name: 'Full-Stack Mentorship',
    topic: 'Reviews · Projects',
    privacy: 'Public',
    members: '5.6k',
    image: '/images/contact-lounge.jpg',
  },
];

export const ABOUT_STORY_FRAMES: StoryFrame[] = [
  {
    step: '01',
    title: 'Learn Together',
    caption: 'Topic communities where real questions earn lasting answers.',
    chips: ['Topic Spaces', 'Accepted Q&A'],
    image: '/images/team-studio.jpg',
  },
  {
    step: '02',
    title: 'Talk Live',
    caption: 'Move instantly from threads to chat, calls, and live rooms.',
    chips: ['SignalR Chat', 'WebRTC Live'],
    image: '/images/live-session.jpg',
    reverse: true,
  },
  {
    step: '03',
    title: 'Think With AI',
    caption: 'Grounded summaries and roadmaps with trusted source citations.',
    chips: ['Authorized RAG', 'Verified Experts'],
    image: '/images/ai-core.jpg',
  },
];

export const ABOUT_TECH_MARQUEE: string[] = [
  'Angular 19',
  'Signals & RxJS',
  'Tailwind v4',
  'ASP.NET Core .NET 8',
  'Clean Architecture',
  'SQL Server',
  'SignalR Hubs',
  'WebRTC',
  'RAG & Vectors',
  'Hangfire',
];
