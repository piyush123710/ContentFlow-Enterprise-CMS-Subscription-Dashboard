# ContentFlow — Enterprise Content Management & Subscription Dashboard

**ContentFlow** is a production-grade Enterprise Content Management System (CMS) and Subscription Dashboard designed for high-velocity publishing organizations, engineering teams, and digital media portals. It combines a robust multi-role editorial workflow with real-time financial telemetry, subscriber management, and an AI-powered content creation studio.

---

## 🚀 Key Features

### 1. Multi-Role Enterprise CMS
- Supports 4 distinct user roles (**Admin**, **Editor**, **Author**, **Subscriber**) with tailored permission boundaries.
- Manages **200+ content entries** across 7 enterprise categories (Engineering, Product, Design, AI & ML, Enterprise, Security, Culture).
- Real-time SEO scoring (0-100) and automated markdown preview.

### 2. Publishing Workflow Kanban Board
- Interactive 5-stage editorial pipeline: **Draft** ➔ **Review** ➔ **Scheduled** ➔ **Published** ➔ **Archived**.
- Seamless stage transitions and real-time status updates.

### 3. Subscribers & MRR Billing Portal
- Tier management for **Free**, **Pro ($29/mo)**, and **Enterprise ($199/mo)** memberships.
- Tracks Monthly Recurring Revenue (MRR), ARR run-rate, blended ARPU, and subscriber churn.

### 4. Recharts Engagement Analytics
- Visualizes readership velocity, subscriber growth trends, and category distribution using Recharts.

### 5. AI Content Studio (Google Gemini API)
- Automated article generation, SEO meta tag synthesis, and structured outline creation powered by `@google/genai`.

### 6. API & GraphQL Hub
- Interactive explorer for **15+ REST microservice endpoints** with live JSON response preview and cURL command generators.

### 7. Storybook Component Library
- Showcase of **20+ reusable React UI components** built with Tailwind CSS and accessible design primitives.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Recharts, Lucide Icons, Motion.
- **Backend**: Node.js, Express.js, REST API Architecture.
- **Database Simulation**: In-memory relational data store with Prisma ORM patterns.
- **AI Integration**: `@google/genai` (Gemini Flash SDK).
- **Build Tooling**: Vite.

---

## 📡 REST API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/content` | Retrieve all content entries with optional filters & pagination |
| `GET` | `/api/v1/content/:id` | Retrieve single content item by ID |
| `POST` | `/api/v1/content` | Create new content entry |
| `PUT` | `/api/v1/content/:id` | Update existing content metadata or body |
| `DELETE` | `/api/v1/content/:id` | Permanently delete content entry |
| `PATCH` | `/api/v1/content/:id/workflow` | Transition publishing stage |
| `GET` | `/api/v1/subscribers` | List subscribers with tier filtering |
| `POST` | `/api/v1/subscribers` | Register new subscriber / upgrade tier |
| `GET` | `/api/v1/analytics` | Fetch engagement stats and Recharts datasets |
| `GET` | `/api/v1/categories` | List available taxonomy categories |
| `GET` | `/api/v1/users` | List enterprise team members and user roles |
| `POST` | `/api/ai/generate` | Gemini AI assistant endpoint for content generation |

---

## 🏁 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Ensure `GEMINI_API_KEY` is configured in your environment secrets for AI generation features.

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```
