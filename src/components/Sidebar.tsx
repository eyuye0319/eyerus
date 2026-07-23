import React from 'react';
import { 
  ListFilter, 
  Clock, 
  CheckCircle2, 
  Tag, 
  TrendingUp, 
  CheckSquare, 
  UserCheck,
  RotateCcw,
  Upload,
  Download
} from 'lucide-react';
import { FilterStatus, Category, TodoItem, TodoStats } from '../types/todo';
import { exportTodosJSON } from '../utils/storage';

interface SidebarProps {
  statusFilter: FilterStatus;
  onStatusFilterChange: (status: FilterStatus) => void;
  categoryFilter: Category | 'all';
  onCategoryFilterChange: (category: Category | 'all') => void;
  categoryCounts: Record<string, number>;
  stats: TodoStats;
  todos: TodoItem[];
  onResetDemo: () => void;
  onImportClick: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

const CATEGORIES_WITH_COLOR: { name: Category; color: string }[] = [
  { name: 'Work', color: 'bg-blue-500' },
  { name: 'Personal', color: 'bg-purple-500' },
  { name: 'Code', color: 'bg-indigo-500' },
  { name: 'Study', color: 'bg-amber-500' },
  { name: 'Health', color: 'bg-emerald-500' },
  { name: 'Finance', color: 'bg-cyan-500' },
  { name: 'Shopping', color: 'bg-rose-500' },
  { name: 'General', color: 'bg-slate-400' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  statusFilter,
  onStatusFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  categoryCounts,
  stats,
  todos,
  onResetDemo,
  onImportClick,
  isOpenMobile,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      <aside className={`
        fixed lg:static top-0 left-0 bottom-0 z-40
        w-72 bg-white dark:bg-slate-900 border-r border-slate-200/90 dark:border-slate-800 
        flex flex-col shrink-0 transition-transform duration-200 ease-in-out
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-xs">
                <CheckSquare className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Wubgzer <span className="text-indigo-600 dark:text-indigo-400">Todo</span>
              </h1>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-widest font-semibold flex items-center gap-1">
              <UserCheck className="w-3 h-3 text-indigo-500 inline" />
              Built by Wubgzer Alemayehu
            </p>
          </div>
        </div>

        {/* Scrollable Navigation & Categories */}
        <div className="flex-1 py-6 px-4 space-y-7 overflow-y-auto">
          
          {/* Main Status Navigation */}
          <section>
            <h3 className="px-3 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5">
              Status Filter
            </h3>
            <nav className="space-y-1">
              <button
                type="button"
                onClick={() => { onStatusFilterChange('all'); onCloseMobile(); }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                  statusFilter === 'all'
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300 font-bold border border-indigo-200/50 dark:border-indigo-800/60'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ListFilter className="w-4 h-4" />
                  <span>All Tasks</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                  {stats.total}
                </span>
              </button>

              <button
                type="button"
                onClick={() => { onStatusFilterChange('active'); onCloseMobile(); }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                  statusFilter === 'active'
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300 font-bold border border-indigo-200/50 dark:border-indigo-800/60'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>Active</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                  {stats.remaining}
                </span>
              </button>

              <button
                type="button"
                onClick={() => { onStatusFilterChange('completed'); onCloseMobile(); }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                  statusFilter === 'completed'
                    ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300 font-bold border border-indigo-200/50 dark:border-indigo-800/60'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Completed</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                  {stats.completed}
                </span>
              </button>
            </nav>
          </section>

          {/* Categories List */}
          <section>
            <div className="flex items-center justify-between px-3 mb-2.5">
              <h3 className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Categories
              </h3>
              {categoryFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => onCategoryFilterChange('all')}
                  className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => { onCategoryFilterChange('all'); onCloseMobile(); }}
                className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  categoryFilter === 'all'
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  All Categories
                </span>
                <span className="text-[11px] font-semibold text-slate-400">{stats.total}</span>
              </button>

              {CATEGORIES_WITH_COLOR.map((cat) => {
                const count = categoryCounts[cat.name] || 0;
                const isSelected = categoryFilter === cat.name;

                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => { onCategoryFilterChange(cat.name); onCloseMobile(); }}
                    className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200/60'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full ${cat.color}`} />
                      {cat.name}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-500">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Quick Tools */}
          <section className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="px-3 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">
              Portfolio Tools
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onImportClick}
                type="button"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Import
              </button>
              <button
                onClick={() => exportTodosJSON(todos)}
                type="button"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Backup
              </button>
            </div>
            <button
              onClick={onResetDemo}
              type="button"
              className="w-full mt-2 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-colors border border-indigo-200/60 dark:border-indigo-800/60"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reload Demo Tasks
            </button>
          </section>

        </div>

        {/* Task Progress Widget at Bottom */}
        <div className="p-4 m-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Task Progress</span>
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{stats.completionRate}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 dark:bg-indigo-400 h-full transition-all duration-500 rounded-full" 
              style={{ width: `${stats.completionRate}%` }} 
            />
          </div>
        </div>

      </aside>
    </>
  );
};
