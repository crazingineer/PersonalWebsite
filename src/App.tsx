import React, { useState } from 'react';
import { Sparkles, Code2, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const [counter, setCounter] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold tracking-tight text-white">Clean Canvas</span>
              <span className="ml-2 text-xs font-mono uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Ready</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Dev Server Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Hero & Welcome */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-300 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Repository Cleared &amp; Initialized Clean
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Ready for your next idea
            </h1>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
              All previous contents and assets have been cleared. Tell me what you'd like to build and we'll craft it from the ground up!
            </p>
          </div>

          {/* Quick Starter Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-2">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3">
                <Code2 className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-slate-200 text-sm mb-1">Modern React 19</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Vite + TypeScript with modern functional components.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-slate-200 text-sm mb-1">Tailwind CSS</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Full utility styling, responsive grid, and dark mode support.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-slate-200 text-sm mb-1">Lucide Icons</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Clean, crisp vector iconography ready to use.
              </p>
            </div>
          </div>

          {/* Interactive Test Counter */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-3 p-2 bg-slate-900/90 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setCounter((c) => c + 1)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <span>Click to test state</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <div className="px-3 py-1 font-mono text-xs text-slate-300">
                Clicks: <span className="font-semibold text-blue-400">{counter}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 px-6 py-4 text-center text-xs text-slate-500 font-mono">
        Clean starter project &bull; Ready for your instructions
      </footer>
    </div>
  );
};

export default App;
