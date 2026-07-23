import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ListFilter, Sparkles, Trash2, CheckCheck } from 'lucide-react';
import { TodoItem, ViewMode } from '../types/todo';
import { TodoItemCard } from './TodoItemCard';

interface TodoListProps {
  todos: TodoItem[];
  onToggleComplete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onEdit: (todo: TodoItem) => void;
  onDuplicate: (todo: TodoItem) => void;
  onDeleteRequest: (todo: TodoItem) => void;
  onToggleSubtask: (todoId: string, subtaskId: string) => void;
  onClearCompleted: () => void;
  onMarkAllCompleted: () => void;
  onResetDemo: () => void;
  viewMode: ViewMode;
  totalUnfilteredCount: number;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggleComplete,
  onTogglePin,
  onEdit,
  onDuplicate,
  onDeleteRequest,
  onToggleSubtask,
  onClearCompleted,
  onMarkAllCompleted,
  onResetDemo,
  viewMode,
  totalUnfilteredCount
}) => {
  const completedCount = todos.filter(t => t.completed).length;

  if (todos.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-8 sm:p-12 text-center border border-slate-200/80 dark:border-slate-700/60 shadow-xs my-6">
        <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-200/60 dark:border-indigo-800/60">
          {totalUnfilteredCount === 0 ? (
            <Sparkles className="w-8 h-8" />
          ) : (
            <ListFilter className="w-8 h-8" />
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          {totalUnfilteredCount === 0 ? "No tasks added yet!" : "No tasks match your filters"}
        </h3>

        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-6">
          {totalUnfilteredCount === 0
            ? "Your task list is clean and empty. Use the input form above to create your first task or load sample demo tasks."
            : "Try adjusting your search query, status filters, or category selections to find what you're looking for."}
        </p>

        {totalUnfilteredCount === 0 && (
          <button
            onClick={onResetDemo}
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Load Demo Tasks</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      
      {/* Batch Action Bar */}
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Showing {todos.length} task{todos.length !== 1 ? 's' : ''}</span>

        <div className="flex items-center gap-2">
          {completedCount > 0 && (
            <button
              onClick={onClearCompleted}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Completed ({completedCount})</span>
            </button>
          )}

          <button
            onClick={onMarkAllCompleted}
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/50 transition-colors"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Mark All Complete</span>
          </button>
        </div>
      </div>

      {/* Task Grid or List Container */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
            : 'space-y-3'
        }
      >
        <AnimatePresence mode="popLayout">
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <TodoItemCard
                todo={todo}
                onToggleComplete={onToggleComplete}
                onTogglePin={onTogglePin}
                onEdit={onEdit}
                onDuplicate={onDuplicate}
                onDeleteRequest={onDeleteRequest}
                onToggleSubtask={onToggleSubtask}
                viewMode={viewMode}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
};
