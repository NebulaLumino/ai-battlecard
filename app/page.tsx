'use client';
import { useState } from 'react';

const COMPETITOR_TYPES = ['Direct Competitor', 'Alternative Solution', 'Legacy Incumbent', 'Open Source', 'New Market Entrant'];
const AUDIENCES = ['Enterprise Buyers', 'Mid-Market', 'SMB', 'Technical/Engineering', 'C-Suite/Executive', 'Procurement'];
const SECTORS = ['SaaS/Tech', 'Financial Services', 'Healthcare', 'Manufacturing', 'Retail', 'Professional Services'];

export default function BattlecardPage() {
  const [company, setCompany] = useState('');
  const [competitor, setCompetitor] = useState('');
  const [compType, setCompType] = useState('Direct Competitor');
  const [audience, setAudience] = useState('Enterprise Buyers');
  const [sector, setSector] = useState('SaaS/Tech');
  const [yourStrengths, setYourStrengths] = useState('');
  const [competitorStrengths, setCompetitorStrengths] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !competitor) { setError('Your company and competitor name are required.'); return; }
    setError('');
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company, competitor, compType, audience, sector, yourStrengths, competitorStrengths }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No output.');
    } catch { setError('Request failed.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-cyan-400 text-sm font-medium">Sales Intelligence</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Competitive Battlecard Generator</h1>
          <p className="text-gray-400 text-sm">Generate competitive intelligence briefings and battlecards</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="space-y-5 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Your Company *</label>
                <input value={company} onChange={e => setCompany(e.target.value)} placeholder="Acme" required
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Competitor *</label>
                <input value={competitor} onChange={e => setCompetitor(e.target.value)} placeholder="Competitor X" required
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Competitor Type</label>
                <select value={compType} onChange={e => setCompType(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500/50">
                  {COMPETITOR_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Target Audience</label>
                <select value={audience} onChange={e => setAudience(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500/50">
                  {AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Industry Sector</label>
                <select value={sector} onChange={e => setSector(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500/50">
                  {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Your Strengths / Differentiators (one per line)</label>
              <textarea value={yourStrengths} onChange={e => setYourStrengths(e.target.value)} rows={3}
                placeholder="Better uptime SLA (99.99% vs 99.5%)\nNative integrations with popular tools\nDedicated CSM for enterprise"
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Competitor's Known Strengths (one per line)</label>
              <textarea value={competitorStrengths} onChange={e => setCompetitorStrengths(e.target.value)} rows={3}
                placeholder="Lower price point\nBrand recognition\nLarger partner ecosystem"
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 resize-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-500/40 text-black font-semibold py-3 rounded-xl text-sm transition-colors">
              {loading ? 'Generating...' : 'Generate Battlecard'}
            </button>
          </form>

          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-sm font-medium text-gray-300 mb-3">Competitive Battlecard</h3>
              {loading ? (
                <div className="flex flex-col items-center justify-center h-48 gap-3">
                  <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
                  <p className="text-gray-500 text-sm">Analyzing competitive landscape...</p>
                </div>
              ) : output ? (
                <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono bg-gray-900/60 rounded-lg p-4 max-h-96 overflow-y-auto">{output}</pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <div className="text-3xl mb-3">⚔️</div>
                  <p className="text-gray-500 text-sm">Your competitive battlecard will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
