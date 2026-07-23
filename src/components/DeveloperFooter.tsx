import React from 'react';
import { Heart, Code2, Github, CheckSquare } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200/80 dark:border-slate-800/80 py-8 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        
        <div className="flex items-center gap-2 font-medium">
          <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
            W
          </div>
          <span>
            <strong>Wubgzer Todo</strong> — Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-current" /> by{' '}
            <strong className="text-slate-800 dark:text-slate-200">Wubgzer Alemayehu</strong>
          </span>
        </div>

        {/* Tech Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] border border-slate-200 dark:border-slate-700">
            React 19
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] border border-slate-200 dark:border-slate-700">
            TypeScript
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] border border-slate-200 dark:border-slate-700">
            Tailwind CSS
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[11px] border border-indigo-200 dark:border-indigo-800">
            Portfolio Project
          </span>
        </div>

      </div>
    </footer>
  );
};
