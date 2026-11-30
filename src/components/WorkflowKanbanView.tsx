import React, { useState, useEffect } from 'react';
import { 
  Kanban, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  Eye, 
  Edit3 
} from 'lucide-react';
import { ContentItem } from '../types';

interface WorkflowKanbanViewProps {
  onEditContent: (item: ContentItem) => void;
}

const STAGES: ContentItem['status'][] = ['Draft', 'Review', 'Scheduled', 'Published', 'Archived'];

export const WorkflowKanbanView: React.FC<WorkflowKanbanViewProps> = ({ onEditContent }) => {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const res = await fetch('/api/v1/content?limit=150');
      const json = await res.json();
      if (json.success) {
        setItems(json.data);
      }
    } catch (err) {
      console.error('Failed to load kanban items', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStageChange = async (id: string, newStatus: ContentItem['status']) => {
    try {
      const res = await fetch(`/api/v1/content/${id}/workflow`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setItems(prev => prev.map(c => c.id === id ? json.data : c));
      }
    } catch (err) {
      console.error('Failed to update stage', err);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6 max-w-[1700px] mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Publishing Workflow Kanban</h2>
        <p className="text-slate-400 text-sm mt-1">
          Track and transition content entries across editorial stages from drafting to archival.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start overflow-x-auto pb-6">
        {STAGES.map((stage) => {
          const stageItems = items.filter(i => i.status === stage);
          return (
            <div key={stage} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col min-w-[280px]">
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    stage === 'Published' ? 'bg-emerald-400' :
                    stage === 'Review' ? 'bg-amber-400' :
                    stage === 'Scheduled' ? 'bg-indigo-400' :
                    stage === 'Archived' ? 'bg-rose-400' : 'bg-slate-500'
                  }`}></span>
                  <h3 className="text-sm font-bold text-slate-200">{stage}</h3>
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-lg bg-slate-800 text-slate-400">
                  {stageItems.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
                {stageItems.length === 0 ? (
                  <div className="text-center py-10 text-xs text-slate-600 border border-dashed border-slate-800 rounded-xl">
                    No items in {stage}
                  </div>
                ) : (
                  stageItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/50 rounded-xl p-3.5 transition-all shadow-md group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-semibold text-indigo-400 border border-slate-800">
                          {item.category}
                        </span>
                        <button
                          onClick={() => onEditContent(item)}
                          className="text-slate-500 hover:text-white transition-colors"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <h4 className="text-xs font-semibold text-slate-200 mt-2 line-clamp-2 leading-relaxed group-hover:text-indigo-300 transition-colors">
                        {item.title}
                      </h4>

                      <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-400">
                        <span>{item.author}</span>
                        <span className="font-mono">SEO: {item.seoScore}</span>
                      </div>

                      {/* Quick stage transition button */}
                      <div className="mt-2 pt-2 border-t border-slate-900/60 flex items-center justify-between">
                        <span className="text-[10px] text-slate-500">Move to:</span>
                        <select
                          value={item.status}
                          onChange={(e) => handleStageChange(item.id, e.target.value as ContentItem['status'])}
                          className="bg-slate-900 text-[10px] text-indigo-300 font-semibold border border-slate-800 rounded px-1.5 py-0.5 focus:outline-none cursor-pointer"
                        >
                          {STAGES.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
