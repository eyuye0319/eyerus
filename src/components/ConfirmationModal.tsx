import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { TodoItem } from '../types/todo';

interface ConfirmationModalProps {
  isOpen: boolean;
  todo: TodoItem | null;
  onClose: () => void;
  onConfirm: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  todo,
  onClose,
  onConfirm
}) => {
  if (!isOpen || !todo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full shadow-xl border border-slate-200 dark:border-slate-700 space-y-4 animate-scaleUp"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 border border-rose-200/60 dark:border-rose-900/60">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <button
            onClick={onClose}
            type="button"
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h3 id="delete-dialog-title" className="text-lg font-bold text-slate-900 dark:text-white">
            Delete Task Confirmation
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
            Are you sure you want to delete the task <strong className="text-slate-900 dark:text-white">"{todo.title}"</strong>? This action cannot be undone.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            type="button"
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-rose-600/20 transition-all"
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
};
