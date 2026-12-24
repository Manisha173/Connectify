import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserAvatarComponent } from '../../../shared/components/images/user-avatar/user-avatar.component';

interface StoryPulse {
  id: string;
  name: string;
  shortLabel: string;
  badge: string;
  title: string;
  image: string;
  ctaLabel: string;
  ctaRoute: string;
  live?: boolean;
  ringStyle: 'live' | 'violet' | 'gold' | 'green';
}

interface PollOption {
  id: string;
  label: string;
  votes: number;
}

interface MiniComment {
  author: string;
  text: string;
  time: string;
}

interface SocialFeedPost {
  id: string;
  type: 'showcase' | 'qa' | 'poll' | 'live';
  author: string;
  roleTag?: string;
  verified?: boolean;
  community: string;
  time: string;
  title: string;
  body: string;
  image?: string;
  tags: string[];
  likes: number;
  liked: boolean;
  bookmarked: boolean;
  solved?: boolean;
  comments: MiniComment[];
  commentsOpen?: boolean;
  pollOptions?: PollOption[];
  votedOptionId?: string | null;
}

interface SuggestedExpert {
  id: string;
  name: string;
  role: string;
  rep: string;
  following: boolean;
}

@Component({
  selector: 'app-member-dashboard',
  standalone: true,
  imports: [RouterLink, UserAvatarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  readonly searchQuery = signal('');
  readonly activeTopic = signal('For You');
  readonly activeStory = signal<StoryPulse | null>(null);
  readonly toast = signal<string | null>(null);

  readonly topics = [
    'For You',
    'Angular 19',
    'ASP.NET Core',
    'AI & RAG',
    'SQL Server',
    'SignalR',
    'WebRTC',
    'UI/UX',
  ];

  readonly trendingHashtags = [
    { tag: 'Angular 19', count: '142 posts' },
    { tag: 'AI & RAG', count: '98 posts' },
    { tag: 'SignalR', count: '64 posts' },
    { tag: 'SQL Server', count: '51 posts' },
  ];

  readonly stories: StoryPulse[] = [
    {
      id: 'st1',
      name: 'Neha Verma',
      shortLabel: 'RAG Live',
      badge: 'LIVE NOW',
      title: 'Authorized RAG Pipelines Walkthrough',
      image: '/images/live-session.jpg',
      ctaLabel: 'Join Live Room',
      ctaRoute: '/member/calls',
      live: true,
      ringStyle: 'live',
    },
    {
      id: 'st2',
      name: 'Riya Sharma',
      shortLabel: 'SignalR DI',
      badge: 'Accepted Q&A',
      title: 'Scoped DI inside SignalR Hubs solved (+25 Rep)',
      image: '/images/hero-bg.jpg',
      ctaLabel: 'Read Solution',
      ctaRoute: '/member/questions/question-details',
      ringStyle: 'green',
    },
    {
      id: 'st3',
      name: 'Arjun Mehta',
      shortLabel: 'NG 19 UI',
      badge: 'Showcase',
      title: 'Zero-dependency ScrollReveal directive with Signals',
      image: '/images/team-studio.jpg',
      ctaLabel: 'View Showcase',
      ctaRoute: '/member/posts/post-details',
      ringStyle: 'violet',
    },
    {
      id: 'st4',
      name: 'Connectify AI',
      shortLabel: 'AI Digest',
      badge: 'Daily Summary',
      title: '3 trending architecture answers cited from your spaces',
      image: '/images/ai-core.jpg',
      ctaLabel: 'Ask AI Assistant',
      ctaRoute: '/member/ai-assistant',
      ringStyle: 'violet',
    },
    {
      id: 'st5',
      name: 'Dev Patel',
      shortLabel: 'SQL Lab',
      badge: 'Verified Expert',
      title: 'Keyset pagination tips for 10M+ post feeds',
      image: '/images/contact-lounge.jpg',
      ctaLabel: 'Explore Tips',
      ctaRoute: '/member/communities/my-communities',
      ringStyle: 'gold',
    },
    {
      id: 'st6',
      name: 'Sana Ali',
      shortLabel: 'Dark UI',
      badge: 'Workshop',
      title: 'Tailwind v4 theme tokens & smooth micro-motion',
      image: '/images/team-studio.jpg',
      ctaLabel: 'RSVP Session',
      ctaRoute: '/member/calls',
      ringStyle: 'violet',
    },
  ];

  readonly posts = signal<SocialFeedPost[]>([
    {
      id: 'p1',
      type: 'showcase',
      author: 'Arjun Mehta',
      roleTag: 'Verified Expert',
      verified: true,
      community: 'Angular 19 Builders',
      time: '42m ago',
      title: 'Built a silky-smooth dark glass UI kit with zero lag transitions',
      body: 'Decoupling scroll-reveal wrappers from hoverable cards instantly eliminates transition-delay lag across grids and counters.',
      image: '/images/team-studio.jpg',
      tags: ['Angular 19', 'UI/UX'],
      likes: 128,
      liked: true,
      bookmarked: false,
      comments: [
        { author: 'Sana Ali', text: 'The transition feel is night and day!', time: '18m ago' },
      ],
    },
    {
      id: 'p2',
      type: 'qa',
      author: 'Riya Sharma',
      community: '.NET Architecture Hub',
      time: '2h ago',
      title: 'How to safely inject scoped services inside SignalR hubs?',
      body: 'SignalR creates a fresh DI scope per hub invocation — constructor injection works cleanly, and use IServiceScopeFactory for background timers.',
      image: '/images/hero-bg.jpg',
      tags: ['ASP.NET Core', 'SignalR'],
      likes: 84,
      liked: false,
      bookmarked: true,
      solved: true,
      comments: [
        { author: 'Dev Patel', text: 'Accepted answer saved me hours!', time: '1h ago' },
      ],
    },
    {
      id: 'p3',
      type: 'poll',
      author: 'Neha Verma',
      roleTag: 'Host',
      verified: true,
      community: 'Applied RAG & AI',
      time: '4h ago',
      title: 'Vote for Friday’s Live Deep-Dive Session 🔥',
      body: 'Pick the topic you want to build live together inside our WebRTC workshop room.',
      tags: ['AI & RAG', 'WebRTC'],
      likes: 57,
      liked: false,
      bookmarked: false,
      comments: [],
      pollOptions: [
        { id: 'opt1', label: 'Authorized RAG with source citations', votes: 46 },
        { id: 'opt2', label: 'WebRTC SFU scaling for group rooms', votes: 29 },
        { id: 'opt3', label: 'SQL Server vector + keyset indexing', votes: 19 },
      ],
      votedOptionId: null,
    },
    {
      id: 'p4',
      type: 'live',
      author: 'Connectify AI',
      community: 'Applied RAG & AI',
      time: '6h ago',
      title: 'Weekly Knowledge Digest is ready with 6 cited answers',
      body: 'Ask follow-up questions over threads you are authorized to read — fast, grounded, and citation-first.',
      image: '/images/ai-core.jpg',
      tags: ['AI & RAG', 'SQL Server'],
      likes: 93,
      liked: false,
      bookmarked: false,
      comments: [],
    },
  ]);

  readonly suggestedExperts = signal<SuggestedExpert[]>([
    { id: 'e1', name: 'Neha Verma', role: 'AI & .NET Architect', rep: '1.8k rep', following: false },
    { id: 'e2', name: 'Dev Patel', role: 'SQL Server Tuning', rep: '1.4k rep', following: true },
    { id: 'e3', name: 'Sana Ali', role: 'Design Systems', rep: '1.1k rep', following: false },
  ]);

  readonly filteredPosts = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const topic = this.activeTopic();

    return this.posts().filter((post) => {
      const matchesTopic =
        topic === 'For You' ||
        post.tags.some((t) => t.toLowerCase() === topic.toLowerCase());
      if (!matchesTopic) return false;

      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.community.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  });

  private toastTimer?: ReturnType<typeof setTimeout>;

  private flashToast(message: string): void {
    this.toast.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(null), 2000);
  }

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  selectTrendingTag(tag: string): void {
    this.activeTopic.set(tag);
    this.searchQuery.set('');
  }

  resetDiscovery(): void {
    this.searchQuery.set('');
    this.activeTopic.set('For You');
  }

  openStory(story: StoryPulse): void {
    this.activeStory.set(story);
  }

  closeStory(): void {
    this.activeStory.set(null);
  }

  toggleLike(postId: string): void {
    this.posts.update((list) =>
      list.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    );
  }

  toggleBookmark(postId: string): void {
    const target = this.posts().find((p) => p.id === postId);
    this.posts.update((list) =>
      list.map((p) =>
        p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p,
      ),
    );
    if (target) {
      this.flashToast(target.bookmarked ? 'Removed from saved' : 'Saved to bookmarks');
    }
  }

  toggleComments(postId: string): void {
    this.posts.update((list) =>
      list.map((p) =>
        p.id === postId ? { ...p, commentsOpen: !p.commentsOpen } : p,
      ),
    );
  }

  addComment(postId: string, input: HTMLInputElement): void {
    const text = input.value.trim();
    if (!text) return;
    this.posts.update((list) =>
      list.map((p) =>
        p.id === postId
          ? {
              ...p,
              commentsOpen: true,
              comments: [...p.comments, { author: 'You', text, time: 'Just now' }],
            }
          : p,
      ),
    );
    input.value = '';
  }

  votePoll(postId: string, optionId: string): void {
    this.posts.update((list) =>
      list.map((p) => {
        if (p.id !== postId || !p.pollOptions || p.votedOptionId) return p;
        return {
          ...p,
          votedOptionId: optionId,
          pollOptions: p.pollOptions.map((opt) =>
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt,
          ),
        };
      }),
    );
    this.flashToast('Vote recorded (preview)');
  }

  pollTotal(options?: PollOption[]): number {
    if (!options) return 0;
    return options.reduce((sum, opt) => sum + opt.votes, 0);
  }

  pollPercent(votes: number, options?: PollOption[]): number {
    const total = this.pollTotal(options);
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
  }

  sharePost(title: string): void {
    this.flashToast(`Link copied for "${title.slice(0, 28)}…"`);
  }

  toggleFollow(expertId: string): void {
    this.suggestedExperts.update((list) =>
      list.map((e) =>
        e.id === expertId ? { ...e, following: !e.following } : e,
      ),
    );
  }

  ringClass(style: StoryPulse['ringStyle']): string {
    switch (style) {
      case 'live':
        return 'story-ring-live';
      case 'gold':
        return 'story-ring-gold';
      case 'green':
        return 'story-ring-green';
      default:
        return 'story-ring-violet';
    }
  }
}
