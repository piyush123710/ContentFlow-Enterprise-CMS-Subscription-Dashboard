import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  ChevronLeft, 
  ChevronRight, 
  FileText,
  Sparkles,
  CheckCircle2,
  Clock,
  MoreVertical
} from 'lucide-react';
import { ContentItem } from '../types';

interface ContentHubViewProps {
  onEditContent: (item: ContentItem) => void;
  onNewContent: () => void;
  searchQuery: string;
}

export const ContentHubView: React.FC<ContentHubViewProps> = ({ onEditContent, onNewContent, searchQuery: externalSearch }) => {
  const [contentList, setContentList] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(externalSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [page, setPage] = useState(1);
  const limit = 15;

  useEffect(() => {
    fetchContent();
  }, [selectedCategory, selectedStatus]);

  const fetchContent = async () => {
    setLoading(true);
    try {
      let url = `/api/v1/content?limit=100`;
      if (selectedStatus !== 'All') url += `&status=${selectedStatus}`;
      if (selectedCategory !== 'All') url += `&category=${selectedCategory}`;

      const res = await fetch(url);
      const json = await res.json();
      if (json.success) {
        setContentList(json.data);
      }
    } catch (err) {
      console.error('Failed to fetch content', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content item?')) return;
    try {
      const res = await fetch(`/api/v1/content/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setContentList(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete content', err);
    }
  };

  // Filter based on search query
  const filtered = contentList.filter(item => {
    const q = (search || externalSearch).toLowerCase();
    return item.title.toLowerCase().includes(q) || item.excerpt.toLowerCase().includes(q) || item.author.toLowerCase().includes(q);
  });

  const totalPages = Math.ceil(filtered.length / limit) || 1;
  const paginatedItems = filtered.slice((page - 1) * limit, page * limit);

  const categories = ['All', 'Engineering', 'Product', 'Design', 'AI & ML', 'Enterprise', 'Security', 'Culture'];
  const statuses = ['All', 'Draft', 'Review', 'Scheduled', 'Published', 'Archived'];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Enterprise Content Hub</h2>
          <p className="text-slate-400 text-sm mt-1">
            Manage, review, and publish over 200+ articles, whitepapers, and documentation entries.
          </p>
        </div>
        <button
          onClick={onNewContent}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Create Content Entry
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by title, author, or excerpt..."
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-1.5">
            <span className="text-xs text-slate-400 font-medium">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-xs text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-slate-900 text-slate-200">{cat}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-1.5">
            <span className="text-xs text-slate-400 font-medium">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-transparent text-xs text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              {statuses.map(st => (
                <option key={st} value={st} className="bg-slate-900 text-slate-200">{st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        {loading ? (
          <div className="flex items-center justify-center p-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          </div>
        ) : paginatedItems.length === 0 ? (
          <div className="text-center py-20 text-slate-500 text-sm">
            No content entries match your filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-950/40">
                  <th className="py-3.5 px-6">Title & Excerpt</th>
                  <th className="py-3.5 px-6">Category</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6">Author</th>
                  <th className="py-3.5 px-6">Views</th>
                  <th className="py-3.5 px-6">SEO Score</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {paginatedItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="py-4 px-6 max-w-sm">
                      <div className="font-semibold text-slate-200 truncate group-hover:text-indigo-400 transition-colors">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">
                        {item.excerpt}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700/60">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        item.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        item.status === 'Review' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        item.status === 'Scheduled' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                        item.status === 'Archived' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                        'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          item.status === 'Published' ? 'bg-emerald-400' :
                          item.status === 'Review' ? 'bg-amber-400' :
                          item.status === 'Scheduled' ? 'bg-indigo-400' :
                          item.status === 'Archived' ? 'bg-rose-400' : 'bg-slate-400'
                        }`}></span>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-slate-300 text-xs font-medium">{item.author}</div>
                      <div className="text-[10px] text-indigo-400">{item.authorRole}</div>
                    </td>
                    <td className="py-4 px-6 text-slate-300 font-mono text-xs">
                      {item.views.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${item.seoScore > 85 ? 'bg-emerald-400' : 'bg-indigo-400'}`} 
                            style={{ width: `${item.seoScore}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-mono text-slate-300">{item.seoScore}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEditContent(item)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                          title="Edit Content"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 transition-all cursor-pointer"
                          title="Delete Content"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex items-center justify-between text-xs text-slate-400">
          <div>
            Showing <span className="font-semibold text-slate-200">{((page - 1) * limit) + 1}</span> to <span className="font-semibold text-slate-200">{Math.min(page * limit, filtered.length)}</span> of <span className="font-semibold text-slate-200">{filtered.length}</span> entries
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 font-semibold text-slate-200 bg-slate-800 rounded-xl">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
