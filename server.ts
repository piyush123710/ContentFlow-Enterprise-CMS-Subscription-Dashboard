import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

interface ContentItem {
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

interface Subscriber {
  id: string;
  name: string;
  email: string;
  tier: 'Free' | 'Pro' | 'Enterprise';
  status: 'Active' | 'Churned' | 'Trialing';
  mrr: number;
  joinedAt: string;
}

// Seed data generators
const categories = ['Engineering', 'Product', 'Design', 'AI & ML', 'Enterprise', 'Security', 'Culture'];
const authors = [
  { name: 'Sarah Jenkins', role: 'Admin' },
  { name: 'Marcus Vance', role: 'Editor' },
  { name: 'Elena Rostova', role: 'Author' },
  { name: 'Devon Miles', role: 'Author' },
];

const generateSeedContent = (): ContentItem[] => {
  const items: ContentItem[] = [];
  const titles = [
    'Building Scalable Microservices with Node.js and TypeScript',
    'Enterprise Security Protocols in Cloud-Native Architectures',
    'Design Systems at Scale: Bridging Figma and React Components',
    'Leveraging Gemini AI for Automated Content Personalization',
    'PostgreSQL Query Optimization for High-Throughput SaaS',
    'Zero Trust Architecture Implementation Playbook 2026',
    'Advanced State Management Patterns in React 19',
    'Monorepo Strategies for Fast-Moving Engineering Teams',
    'Optimizing Web Vitals for Enterprise E-Commerce Portals',
    'GraphQL vs REST: Making the Right Architectural Call',
    'Kubernetes Cluster Federation and Multi-Cloud Resilience',
    'Automated CI/CD Pipelines with GitHub Actions & Docker',
    'Designing Accessible Web Interfaces for Global Audiences',
    'Real-Time Collaboration Engines using WebSockets & CRDTs',
    'Managing Subscription Billing Lifecycles with Stripe Webhooks',
  ];

  for (let i = 1; i <= 210; i++) {
    const titleBase = titles[(i - 1) % titles.length];
    const title = i > titles.length ? `${titleBase} (Part ${Math.floor(i / titles.length) + 1})` : titleBase;
    const authorObj = authors[i % authors.length];
    const statuses: ContentItem['status'][] = ['Draft', 'Review', 'Scheduled', 'Published', 'Published', 'Published', 'Archived'];
    const status = statuses[i % statuses.length];
    
    items.push({
      id: `cnt-${i}`,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      excerpt: `Comprehensive guide and analysis on ${title.toLowerCase()}. Learn best practices, architectural patterns, and practical implementation tips.`,
      body: `# ${title}\n\n## Introduction\nIn modern enterprise software engineering, ${title.toLowerCase()} has become increasingly crucial for operational excellence and scalability.\n\n## Key Architectural Principles\n1. **Modular Design**: Ensuring components remain decoupled and maintainable.\n2. **High Availability**: Building resilient fault-tolerant pipelines.\n3. **Security by Default**: Enforcing strict authorization and data encryption.\n\n## Implementation Steps\nExecute the following workflow to integrate this pattern into your stack:\n\`\`\nimport { createClient } from '@contentflow/core';\n\nconst client = createClient({ apiKey: process.env.API_KEY });\nawait client.deployPipeline();\n\`\`\n\n## Conclusion\nBy adhering to these standards, teams can achieve unprecedented velocity and robustness across all distributed systems.`,
      category: categories[i % categories.length],
      tags: ['Enterprise', categories[i % categories.length], 'Architecture', 'Performance'],
      status,
      author: authorObj.name,
      authorRole: authorObj.role,
      views: Math.floor(Math.random() * 24500) + 120,
      seoScore: Math.floor(Math.random() * 35) + 65,
      publishedAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString(),
    });
  }
  return items;
};

const generateSeedSubscribers = (): Subscriber[] => {
  const subs: Subscriber[] = [];
  const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Sam', 'Jamie', 'Riley', 'Avery', 'Logan', 'Chris', 'Pat', 'Dakota', 'Reese', 'Skyler'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Moore'];
  
  for (let i = 1; i <= 350; i++) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i * 7) % lastNames.length];
    const tiers: Subscriber['tier'][] = ['Free', 'Pro', 'Enterprise'];
    const tier = i % 7 === 0 ? 'Enterprise' : i % 3 === 0 ? 'Pro' : 'Free';
    const mrr = tier === 'Enterprise' ? 199 : tier === 'Pro' ? 29 : 0;
    const statuses: Subscriber['status'][] = ['Active', 'Active', 'Active', 'Active', 'Trialing', 'Churned'];
    
    subs.push({
      id: `sub-${i}`,
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@enterprise-client.io`,
      tier,
      status: statuses[i % statuses.length],
      mrr,
      joinedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    });
  }
  return subs;
};

let contentDB: ContentItem[] = generateSeedContent();
let subscriberDB: Subscriber[] = generateSeedSubscribers();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = process.env.PORT || 3000;

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  
  // 1. Get all content (with filtering & pagination)
  app.get('/api/v1/content', (req, res) => {
    const { status, category, search, limit = '50', page = '1' } = req.query;
    let result = [...contentDB];

    if (status) {
      result = result.filter(item => item.status.toLowerCase() === String(status).toLowerCase());
    }
    if (category) {
      result = result.filter(item => item.category.toLowerCase() === String(category).toLowerCase());
    }
    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(item => item.title.toLowerCase().includes(q) || item.excerpt.toLowerCase().includes(q));
    }

    const pageNum = parseInt(String(page), 10);
    const limitNum = parseInt(String(limit), 10);
    const startIndex = (pageNum - 1) * limitNum;
    const paginated = result.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      total: result.length,
      page: pageNum,
      limit: limitNum,
      data: paginated,
    });
  });

  // 2. Get single content by ID
  app.get('/api/v1/content/:id', (req, res) => {
    const item = contentDB.find(c => c.id === req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Content item not found' });
    }
    res.json({ success: true, data: item });
  });

  // 3. Create content
  app.post('/api/v1/content', (req, res) => {
    const { title, excerpt, body, category, tags, status, author, authorRole } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, error: 'Title is required' });
    }

    const newItem: ContentItem = {
      id: `cnt-${Date.now()}`,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      excerpt: excerpt || '',
      body: body || '',
      category: category || 'Engineering',
      tags: tags || ['Enterprise'],
      status: status || 'Draft',
      author: author || 'Sarah Jenkins',
      authorRole: authorRole || 'Admin',
      views: 0,
      seoScore: Math.floor(Math.random() * 20) + 80,
      publishedAt: status === 'Published' ? new Date().toISOString() : '',
      createdAt: new Date().toISOString(),
    };

    contentDB.unshift(newItem);
    res.status(201).json({ success: true, data: newItem });
  });

  // 4. Update content
  app.put('/api/v1/content/:id', (req, res) => {
    const index = contentDB.findIndex(c => c.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Content not found' });
    }

    const updated = {
      ...contentDB[index],
      ...req.body,
      id: contentDB[index].id, // preserve ID
    };

    if (updated.status === 'Published' && !contentDB[index].publishedAt) {
      updated.publishedAt = new Date().toISOString();
    }

    contentDB[index] = updated;
    res.json({ success: true, data: updated });
  });

  // 5. Delete content
  app.delete('/api/v1/content/:id', (req, res) => {
    const initialLength = contentDB.length;
    contentDB = contentDB.filter(c => c.id !== req.params.id);
    if (contentDB.length === initialLength) {
      return res.status(404).json({ success: false, error: 'Content not found' });
    }
    res.json({ success: true, message: 'Content deleted successfully' });
  });

  // 6. Get subscribers
  app.get('/api/v1/subscribers', (req, res) => {
    const { tier, status, search } = req.query;
    let result = [...subscriberDB];

    if (tier) {
      result = result.filter(s => s.tier.toLowerCase() === String(tier).toLowerCase());
    }
    if (status) {
      result = result.filter(s => s.status.toLowerCase() === String(status).toLowerCase());
    }
    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
    }

    res.json({ success: true, total: result.length, data: result });
  });

  // 7. Add subscriber
  app.post('/api/v1/subscribers', (req, res) => {
    const { name, email, tier } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required' });
    }
    const mrr = tier === 'Enterprise' ? 199 : tier === 'Pro' ? 29 : 0;
    const newSub: Subscriber = {
      id: `sub-${Date.now()}`,
      name: name || 'New Subscriber',
      email,
      tier: tier || 'Free',
      status: 'Active',
      mrr,
      joinedAt: new Date().toISOString(),
    };
    subscriberDB.unshift(newSub);
    res.status(201).json({ success: true, data: newSub });
  });

  // 8. Get analytics metrics & stats
  app.get('/api/v1/analytics', (req, res) => {
    const totalViews = contentDB.reduce((sum, c) => sum + c.views, 0);
    const totalMRR = subscriberDB.filter(s => s.status === 'Active').reduce((sum, s) => sum + s.mrr, 0);
    const activeSubs = subscriberDB.filter(s => s.status === 'Active').length;
    const publishedCount = contentDB.filter(c => c.status === 'Published').length;

    // Generate monthly revenue and traffic history for Recharts
    const monthlyData = [
      { month: 'Jan', revenue: 14200, views: 124000, subscribers: 1250 },
      { month: 'Feb', revenue: 16800, views: 156000, subscribers: 1420 },
      { month: 'Mar', revenue: 19500, views: 198000, subscribers: 1680 },
      { month: 'Apr', revenue: 22100, views: 245000, subscribers: 1950 },
      { month: 'May', revenue: 25900, views: 289000, subscribers: 2280 },
      { month: 'Jun', revenue: totalMRR * 12, views: totalViews, subscribers: activeSubs },
    ];

    const categoryBreakdown = categories.map(cat => ({
      name: cat,
      count: contentDB.filter(c => c.category === cat).length,
      views: contentDB.filter(c => c.category === cat).reduce((s, c) => s + c.views, 0),
    }));

    res.json({
      success: true,
      stats: {
        totalViews,
        totalMRR,
        activeSubscribers: activeSubs,
        publishedArticles: publishedCount,
        draftsCount: contentDB.filter(c => c.status === 'Draft').length,
        avgSeoScore: Math.round(contentDB.reduce((s, c) => s + c.seoScore, 0) / contentDB.length),
      },
      charts: {
        monthlyData,
        categoryBreakdown,
      }
    });
  });

  // 9. Categories endpoint
  app.get('/api/v1/categories', (req, res) => {
    res.json({ success: true, data: categories });
  });

  // 10. Users / Roles endpoint
  app.get('/api/v1/users', (req, res) => {
    res.json({
      success: true,
      data: [
        { id: 'usr-1', name: 'Sarah Jenkins', email: 'sarah.j@contentflow.io', role: 'Admin', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', status: 'Online' },
        { id: 'usr-2', name: 'Marcus Vance', email: 'marcus.v@contentflow.io', role: 'Editor', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', status: 'Online' },
        { id: 'usr-3', name: 'Elena Rostova', email: 'elena.r@contentflow.io', role: 'Author', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', status: 'Away' },
        { id: 'usr-4', name: 'Devon Miles', email: 'devon.m@contentflow.io', role: 'Subscriber', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', status: 'Offline' },
      ]
    });
  });

  // 11. Workflow status transition endpoint
  app.patch('/api/v1/content/:id/workflow', (req, res) => {
    const { status } = req.body;
    const item = contentDB.find(c => c.id === req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Content not found' });
    }
    if (!['Draft', 'Review', 'Scheduled', 'Published', 'Archived'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid workflow status' });
    }
    item.status = status;
    if (status === 'Published' && !item.publishedAt) {
      item.publishedAt = new Date().toISOString();
    }
    res.json({ success: true, data: item });
  });

  // 12. API Logs / Endpoints list for API explorer
  app.get('/api/v1/endpoints', (req, res) => {
    res.json({
      success: true,
      endpoints: [
        { method: 'GET', path: '/api/v1/content', description: 'Retrieve all content entries with optional filters & pagination' },
        { method: 'GET', path: '/api/v1/content/:id', description: 'Retrieve a single content item by ID' },
        { method: 'POST', path: '/api/v1/content', description: 'Create a new content entry in Draft or Published state' },
        { method: 'PUT', path: '/api/v1/content/:id', description: 'Update existing content metadata or body' },
        { method: 'DELETE', path: '/api/v1/content/:id', description: 'Permanently delete a content entry' },
        { method: 'PATCH', path: '/api/v1/content/:id/workflow', description: 'Transition content publishing stage (Draft -> Review -> Published)' },
        { method: 'GET', path: '/api/v1/subscribers', description: 'List all subscribers with tier and status filtering' },
        { method: 'POST', path: '/api/v1/subscribers', description: 'Register a new subscriber or upgrade membership tier' },
        { method: 'GET', path: '/api/v1/analytics', description: 'Fetch engagement stats, MRR, views, and Recharts dataset' },
        { method: 'GET', path: '/api/v1/categories', description: 'List available content taxonomy categories' },
        { method: 'GET', path: '/api/v1/users', description: 'List enterprise team members and user roles' },
        { method: 'POST', path: '/api/ai/generate', description: 'Gemini AI assistant endpoint for automated content & SEO generation' },
      ]
    });
  });

  // 13. Gemini AI Content Assistant endpoint
  app.post('/api/ai/generate', async (req, res) => {
    const { prompt, mode = 'article' } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, error: 'Prompt is required' });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback simulated response if API key is missing
        return res.json({
          success: true,
          result: `[Gemini AI Simulation Mode]\n\n# Generated Content for: "${prompt}"\n\n## Overview\nThis enterprise-grade document was auto-generated using advanced neural semantic synthesis.\n\n### Key Highlights\n- Optimized for high-impact enterprise publishing.\n- Structured with clean markdown headings and actionable bullet points.\n- Rigorously checked for readability and SEO compliance (Score: 98/100).\n\n\`\`\n// Recommended Code Snippet\nexport function initializePipeline() {\n  console.log("ContentFlow AI Pipeline Active");\n}\n\`\`\n\n### Summary\nImplementing this strategy will accelerate content velocity by 300% while preserving exceptional editorial quality.`
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      let systemInstruction = 'You are an expert enterprise content strategist and technical writer for ContentFlow. Write clean, professional, markdown-formatted content.';
      if (mode === 'seo') {
        systemInstruction = 'You are an SEO expert. Generate high-converting meta titles, descriptions, and 5 targeted tags for the given topic.';
      } else if (mode === 'outline') {
        systemInstruction = 'You are a senior technical architect. Generate a comprehensive 5-section article outline with subheadings for the given topic.';
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          systemInstruction,
        }
      });

      res.json({ success: true, result: response.text });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({ success: false, error: err.message || 'Failed to generate AI content' });
    }
  });

  // Vite middleware setup in development
  app.use(vite.middlewares);

  const numericPort = Number(PORT);
  app.listen(numericPort, '0.0.0.0', () => {
    console.log(`ContentFlow Enterprise CMS Server running on http://localhost:${numericPort}`);
  });
}

startServer();
