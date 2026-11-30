export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[];
  status: 'Draft' | 'Review' | 'Scheduled' | 'Published' | 'Archived';
  author: string;
  authorRole: string;
  views: number;
  seoScore: number;
  publishedAt: string;
  createdAt: string;
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  tier: 'Free' | 'Pro' | 'Enterprise';
  status: 'Active' | 'Churned' | 'Trialing';
  mrr: number;
  joinedAt: string;
}

export interface UserRole {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Author' | 'Subscriber';
  avatar: string;
  status: string;
}

export interface AnalyticsData {
  stats: {
    totalViews: number;
    totalMRR: number;
    activeSubscribers: number;
    publishedArticles: number;
    draftsCount: number;
    avgSeoScore: number;
  };
  charts: {
    monthlyData: { month: string; revenue: number; views: number; subscribers: number }[];
    categoryBreakdown: { name: string; count: number; views: number }[];
  };
}

export interface ApiEndpoint {
  method: string;
  path: string;
  description: string;
}
