import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Send, 
  Copy, 
  Check, 
  Code, 
  Layers, 
  Zap, 
  Server 
} from 'lucide-react';
import { ApiEndpoint } from '../types';

export const ApiExplorerView: React.FC = () => {
  const [endpoints, setEndpoints] = useState<ApiEndpoint[]>([]);
  const [selectedEndpoint, setSelectedEndpoint] = useState<ApiEndpoint | null>(null);
  const [responseOutput, setResponseOutput] = useState<string>('// Select an endpoint on the left and click "Execute Request" to test the API route.');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchEndpoints();
  }, []);

  const fetchEndpoints = async () => {
    try {
      const res = await fetch('/api/v1/endpoints');
      const json = await res.json();
      if (json.success) {
        setEndpoints(json.endpoints);
        setSelectedEndpoint(json.endpoints[0]);
      }
    } catch (err) {
      console.error('Failed to load endpoints', err);
    }
  };

  const handleExecute = async (endpoint: ApiEndpoint) => {
    setSelectedEndpoint(endpoint);
    setLoading(true);
    setResponseOutput('Executing request...');

    try {
      let fetchUrl = endpoint.path;
      if (fetchUrl.includes(':id')) {
        fetchUrl = fetchUrl.replace(':id', 'cnt-1');
      }

      const options: RequestInit = {
        method: endpoint.method,
        headers: { 'Content-Type': 'application/json' },
      };

      if (endpoint.method === 'POST') {
        options.body = JSON.stringify({ title: 'Test API Article', category: 'Engineering' });
      }

      const res = await fetch(fetchUrl, options);
      const json = await res.json();
      setResponseOutput(JSON.stringify(json, null, 2));
    } catch (err: any) {
      setResponseOutput(JSON.stringify({ success: false, error: err.message }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const curlCommand = selectedEndpoint 
    ? `curl -X ${selectedEndpoint.method} "https://contentflow.internal${selectedEndpoint.path}" \\\n  -H "Authorization: Bearer cf_live_sec_994821" \\\n  -H "Content-Type: application/json"`
    : '';

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/30">
          <Server className="w-3.5 h-3.5" /> 15+ REST API & GraphQL Endpoints
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">API & Microservice Hub</h2>
        <p className="text-slate-400 text-sm mt-1">
          Test live backend routes, inspect JSON payloads, and generate cURL or SDK integration snippets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Endpoints List */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 max-h-[700px] overflow-y-auto">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
            Available API Routes
          </div>
          {endpoints.map((ep, idx) => {
            const isSelected = selectedEndpoint?.path === ep.path && selectedEndpoint?.method === ep.method;
            return (
              <button
                key={idx}
                onClick={() => handleExecute(ep)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                    ep.method === 'GET' ? 'bg-emerald-500/20 text-emerald-400' :
                    ep.method === 'POST' ? 'bg-indigo-500/20 text-indigo-400' :
                    ep.method === 'PUT' ? 'bg-amber-500/20 text-amber-400' :
                    ep.method === 'PATCH' ? 'bg-violet-500/20 text-violet-400' :
                    'bg-rose-500/20 text-rose-400'
                  }`}>
                    {ep.method}
                  </span>
                  <span className="font-mono text-xs text-slate-400 truncate max-w-[180px]">{ep.path}</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1 mt-1">{ep.description}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Endpoint Inspector & Response */}
        <div className="lg:col-span-2 space-y-6">
          {selectedEndpoint && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded font-mono text-xs font-bold ${
                      selectedEndpoint.method === 'GET' ? 'bg-emerald-500/20 text-emerald-400' :
                      selectedEndpoint.method === 'POST' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {selectedEndpoint.method}
                    </span>
                    <span className="font-mono text-sm font-semibold text-white">{selectedEndpoint.path}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">{selectedEndpoint.description}</p>
                </div>
                <button
                  onClick={() => handleExecute(selectedEndpoint)}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Execute Request
                </button>
              </div>

              {/* cURL Snippet */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">cURL Request</span>
                  <button
                    onClick={handleCopyCurl}
                    className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied cURL!' : 'Copy cURL'}</span>
                  </button>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-slate-300 overflow-x-auto">
                  {curlCommand}
                </div>
              </div>

              {/* Response Output */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400">Response Payload (JSON)</span>
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-emerald-400 overflow-y-auto max-h-[350px] whitespace-pre">
                  {loading ? 'Loading response...' : responseOutput}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
