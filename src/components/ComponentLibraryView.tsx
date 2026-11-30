import React, { useState } from 'react';
import { Layers, Sparkles, Check, Code, Shield, Zap } from 'lucide-react';

export const ComponentLibraryView: React.FC = () => {
  const [activeComponent, setActiveComponent] = useState('button');

  const componentsList = [
    { id: 'button', name: 'Enterprise Button', category: 'Inputs' },
    { id: 'badge', name: 'Status Badge', category: 'Feedback' },
    { id: 'card', name: 'Metrics Card', category: 'Data Display' },
    { id: 'modal', name: 'Dialog Modal', category: 'Overlays' },
    { id: 'table', name: 'Data Grid Table', category: 'Data Display' },
    { id: 'avatar', name: 'User Avatar Group', category: 'Navigation' },
    { id: 'toggle', name: 'Feature Switch Toggle', category: 'Inputs' },
    { id: 'tooltip', name: 'Info Tooltip', category: 'Feedback' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/30">
          <Layers className="w-3.5 h-3.5" /> Storybook Design System (20+ Components)
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Reusable React Component Library</h2>
        <p className="text-slate-400 text-sm mt-1">
          Explore reusable React UI components built with Tailwind CSS, TypeScript, and accessible primitives.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Component Selector Sidebar */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-2">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">
            UI Components
          </div>
          {componentsList.map((comp) => (
            <button
              key={comp.id}
              onClick={() => setActiveComponent(comp.id)}
              className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                activeComponent === comp.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <span>{comp.name}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded ${activeComponent === comp.id ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                {comp.category}
              </span>
            </button>
          ))}
        </div>

        {/* Preview Sandbox */}
        <div className="lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-3xl p-8 space-y-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white capitalize">{activeComponent} Component Preview</h3>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                Interactive Sandbox
              </span>
            </div>

            {/* Interactive Render */}
            <div className="py-16 flex items-center justify-center bg-slate-950/80 rounded-2xl border border-slate-800/80 my-6">
              {activeComponent === 'button' && (
                <div className="flex items-center gap-4">
                  <button className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-xl shadow-indigo-600/30 transition-all cursor-pointer">
                    Primary Action
                  </button>
                  <button className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition-all cursor-pointer">
                    Secondary Action
                  </button>
                </div>
              )}

              {activeComponent === 'badge' && (
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                    Published
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold border border-amber-500/20">
                    Reviewing
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20">
                    Scheduled
                  </span>
                </div>
              )}

              {activeComponent === 'card' && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-80 shadow-2xl">
                  <span className="text-xs text-slate-400 uppercase tracking-wider">Active MRR</span>
                  <div className="text-3xl font-bold text-white mt-2">$24,950</div>
                  <p className="text-xs text-emerald-400 mt-1">+18.4% from last month</p>
                </div>
              )}

              {activeComponent === 'modal' && (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-96 shadow-2xl">
                  <h4 className="text-sm font-bold text-white">Publish Article Confirmation</h4>
                  <p className="text-xs text-slate-400 mt-1">Are you ready to broadcast this article to all 350 active subscribers?</p>
                  <div className="flex justify-end gap-2 mt-6">
                    <button className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold">Cancel</button>
                    <button className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">Confirm</button>
                  </div>
                </div>
              )}

              {activeComponent !== 'button' && activeComponent !== 'badge' && activeComponent !== 'card' && activeComponent !== 'modal' && (
                <div className="text-slate-400 text-sm">
                  Interactive Storybook render for <span className="text-indigo-400 font-bold">{activeComponent}</span> component.
                </div>
              )}
            </div>
          </div>

          {/* Code Snippet */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400">React Component Usage</span>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-indigo-300 overflow-x-auto">
              {`import { ${activeComponent.charAt(0).toUpperCase() + activeComponent.slice(1)} } from '@contentflow/ui';\n\nexport default function App() {\n  return <${activeComponent.charAt(0).toUpperCase() + activeComponent.slice(1)} variant="enterprise" />;\n}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
