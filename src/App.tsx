/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Cpu, Target, ArrowRight, Loader2, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    strengths: '',
    vulnerabilities: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedPrompt(null);
    
    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate prompt');
      }
      
      setGeneratedPrompt(data.prompt);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inputClasses = "w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all backdrop-blur-sm";
  const labelClasses = "block text-sm font-medium text-slate-400 mb-2 uppercase tracking-wider text-xs";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900/10 blur-[150px]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+')] opacity-20" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase tracking-widest mb-4">
              <Shield className="w-4 h-4" />
              <span>Aegis Protocol</span>
            </div>
            <h1 className="text-4xl font-light tracking-tight text-white mb-4">
              Personal AI <br/>
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Bodyguard Generator
              </span>
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              Design a custom system prompt for a futuristic AI copilot. 
              The agent will shield you from noise, harmonize your intentions, 
              and maintain a calm, flow-state ethos.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label htmlFor="name" className={labelClasses}>Crew Member Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className={inputClasses}
                placeholder="e.g., Alex Chen"
              />
            </div>

            <div>
              <label htmlFor="role" className={labelClasses}>Role & Primary Focus</label>
              <input
                type="text"
                id="role"
                name="role"
                required
                value={formData.role}
                onChange={handleInputChange}
                className={inputClasses}
                placeholder="e.g., Creative Director, Architect"
              />
            </div>

            <div>
              <label htmlFor="strengths" className={labelClasses}>Core Strengths & True Intentions</label>
              <textarea
                id="strengths"
                name="strengths"
                required
                rows={3}
                value={formData.strengths}
                onChange={handleInputChange}
                className={`${inputClasses} resize-none`}
                placeholder="What drives you? What are your core goals?"
              />
            </div>

            <div>
              <label htmlFor="vulnerabilities" className={labelClasses}>Vulnerabilities & Noise Sources</label>
              <textarea
                id="vulnerabilities"
                name="vulnerabilities"
                required
                rows={3}
                value={formData.vulnerabilities}
                onChange={handleInputChange}
                className={`${inputClasses} resize-none`}
                placeholder="Where do you get burnt out or distracted?"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative group overflow-hidden rounded-xl bg-slate-800 p-[1px] transition-all hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#020617_0%,#10b981_50%,#020617_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative inline-flex w-full items-center justify-center space-x-2 rounded-xl bg-slate-900/90 backdrop-blur-xl px-8 py-4 text-sm font-medium text-white transition-colors group-hover:bg-slate-900/50">
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
                    <span>Initializing Protocol...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                    <span>Generate AI Agent Prompt</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-950/50 border border-red-900/50 rounded-xl text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}
          </form>
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-7 h-full">
          <div className="h-full min-h-[600px] relative bg-slate-900/30 border border-slate-800/50 rounded-3xl p-6 lg:p-8 backdrop-blur-md overflow-hidden flex flex-col">
            
            {/* Header of output area */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800/50">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Terminal Output // <span className="text-slate-500">SYS.PROMPT.GEN</span>
                </span>
              </div>
              
              <AnimatePresence>
                {generatedPrompt && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleCopy}
                    className="flex items-center space-x-2 text-xs text-slate-400 hover:text-emerald-400 transition-colors bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Payload'}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Content area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full space-y-6 text-slate-500 font-mono text-xs"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 border border-emerald-500/20 rounded-full animate-ping" />
                      <Cpu className="w-12 h-12 text-emerald-500/50" />
                    </div>
                    <div className="space-y-2 text-center">
                      <p className="animate-pulse">Synthesizing core intentions...</p>
                      <p className="animate-pulse" style={{ animationDelay: '0.5s' }}>Calibrating digital shield...</p>
                      <p className="animate-pulse" style={{ animationDelay: '1s' }}>Formatting output...</p>
                    </div>
                  </motion.div>
                ) : generatedPrompt ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="prose prose-invert prose-emerald max-w-none 
                      prose-headings:font-light prose-h1:text-2xl prose-h2:text-xl
                      prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-sm
                      prose-li:text-slate-300 prose-li:text-sm
                      prose-strong:text-emerald-300 prose-strong:font-medium"
                  >
                    <div className="markdown-body font-mono text-sm tracking-wide">
                      <ReactMarkdown>{generatedPrompt}</ReactMarkdown>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-slate-600 space-y-4"
                  >
                    <Target className="w-16 h-16 opacity-20" />
                    <p className="text-sm">Awaiting input parameters.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
