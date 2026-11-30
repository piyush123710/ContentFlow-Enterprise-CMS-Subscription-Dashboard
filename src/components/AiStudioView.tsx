import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  FileText, 
  Bot, 
  Zap, 
  RefreshCw 
} from 'lucide-react';

export const AiStudioView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState<'article' | 'seo' | 'outline'>('article');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setResult('');

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode }),
      });
      const json = await res.json();
      if (json.success) {
        setResult(json.result);
      } else {
        setResult('Error: ' + json.error);
      }
    } catch (err: any) {
      setResult('Failed to connect to Gemini AI API: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presets = [
    'Write a comprehensive guide on Zero Trust Security in 2026',
    'Generate SEO meta tags and 5 targeted keywords for SaaS scalability',
    'Create an architectural outline for real-time WebSockets and CRDTs',
    'Draft an enterprise release note for PostgreSQL query optimization',
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/30">
            <Sparkles className="w-3.5 h-3.5" /> Powered by Google Gemini AI SDK
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">AI Content Studio & Assistant</h2>
          <p className="text-slate-400 text-sm mt-1">
            Automate content creation, SEO optimization, and article structuring with state-of-the-art neural generation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Input Form & Presets */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Generation Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'article', label: 'Full Article' },
                  { id: 'seo', label: 'SEO & Meta' },
                  { id: 'outline', label: 'Outline' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id as any)}
                    className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      mode === m.id
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Prompt / Topic
              </label>
              <textarea
                rows={5}
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want Gemini AI to generate..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating Neural Content...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Content</span>
                </>
              )}
            </button>
          </form>

          {/* Presets */}
          <div className="pt-4 border-t border-slate-800">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-3">
              Quick Enterprise Prompts
            </span>
            <div className="space-y-2">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(p)}
                  className="w-full text-left p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/50 text-xs text-slate-300 transition-all cursor-pointer truncate"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Output Viewer */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">Generated Output</h3>
            </div>
            {result && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Output'}</span>
              </button>
            )}
          </div>

          <div className="flex-1 my-6 overflow-y-auto max-h-[600px] bg-slate-950/80 rounded-2xl p-6 border border-slate-800/80 font-mono text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-slate-500 gap-3">
                <RefreshCw className="w-8 h-8 animate-spin text-indigo-500" />
                <p className="text-xs">Gemini AI is crafting your enterprise content...</p>
              </div>
            ) : result ? (
              result
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-20 text-slate-600 gap-2">
                <Sparkles className="w-8 h-8 text-slate-700" />
                <p className="text-xs">Enter a prompt on the left or pick a quick preset to begin generation.</p>
              </div>
            )}
          </div>

          <div className="text-xs text-slate-500 flex items-center justify-between pt-4 border-t border-slate-800">
            <span>Model: gemini-2.5-flash</span>
            <span>Temperature: 0.7</span>
          </div>
        </div>
      </div>
    </div>
  );
};
