import React, { useState } from 'react';
import { 
  Check, 
  Calendar, 
  Tag, 
  Trash2, 
  Edit3, 
  Copy, 
  Pin, 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  Clock, 
  CheckSquare 
} from 'lucide-react';
import { TodoItem, Priority } from '../types/todo';

interface TodoItemCardProps {
  todo: TodoItem;
  onToggleComplete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onEdit: (todo: TodoItem) => void;
  onDuplicate: (todo: TodoItem) => void;
  onDeleteRequest: (todo: TodoItem) => void;
  onToggleSubtask: (todoId: string, subtaskId: string) => void;
  viewMode?: 'list' | 'grid';
}

export const TodoItemCard: React.FC<TodoItemCardProps> = ({
  todo,
  onToggleComplete,
  onTogglePin,
  onEdit,
  onDuplicate,
  onDeleteRequest,
  onToggleSubtask,
  viewMode = 'list'
}) => {
  const [showSubtasks, setShowSubtasks] = useState(false);

  // Priority Badge Styling
  const getPriorityBadge = (p: Priority) => {
    switch (p) {
      case 'high':
        return (
          <span className="px-2 py-0.5 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 text-[10px] font-bold rounded uppercase tracking-wider border border-rose-200/50 dark:border-rose-900/50">
            High Priority
          </span>
        );
      case 'medium':
        return (
          <span className="px-2 py-0.5 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200/50 dark:border-amber-900/50">
            Medium Priority
          </span>
        );
      case 'low':
        return (
          <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-200/50 dark:border-emerald-900/50">
            Low Priority
          </span>
        );
    }
  };

  // Due Date Label
  const getDueDateLabel = () => {
    if (!todo.dueDate) return null;

    const todayStr = new Date().toISOString().split('T')[0];
    const isOverdue = !todo.completed && todo.dueDate < todayStr;
    const isToday = todo.dueDate === todayStr;

    if (isOverdue) {
      return (
        <span className="text-xs text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> Due {todo.dueDate}
        </span>
      );
    }
    if (isToday) {
      return (
        <span className="text-xs text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
          <Clock className="w-3 h-3" /> Today
        </span>
      );
    }

    return (
      <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
        <Calendar className="w-3 h-3" /> Due {todo.dueDate}
      </span>
    );
  };

  const completedSubtasksCount = todo.subtasks?.filter(s => s.completed).length || 0;
  const totalSubtasksCount = todo.subtasks?.length || 0;

  return (
    <div
      className={`group relative p-4 bg-white dark:bg-slate-800 border rounded-2xl shadow-xs transition-all ${
        todo.completed
          ? 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 opacity-75'
          : todo.pinned
          ? 'border-indigo-300 dark:border-indigo-800 bg-indigo-50/20 dark:bg-slate-800 hover:border-indigo-400'
          : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700'
      }`}
    >
      {/* Pinned Indicator */}
      {todo.pinned && (
        <div className="absolute -top-2 right-4 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-xs">
          <Pin className="w-2.5 h-2.5 fill-current" /> Pinned
        </div>
      )}

      <div className="flex items-start gap-3.5">
        
        {/* Round Checkbox */}
        <button
          type="button"
          onClick={() => onToggleComplete(todo.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
            todo.completed
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500 bg-white dark:bg-slate-900'
          }`}
          aria-label={todo.completed ? "Mark incomplete" : "Mark completed"}
        >
          {todo.completed && <Check className="w-4 h-4 stroke-[2.5]" />}
        </button>

        {/* Task Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              onClick={() => onToggleComplete(todo.id)}
              className={`text-sm font-semibold cursor-pointer transition-colors ${
                todo.completed
                  ? 'text-slate-400 dark:text-slate-500 line-through'
                  : 'text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400'
              }`}
            >
              {todo.title}
            </span>
            {getPriorityBadge(todo.priority)}
          </div>

          {todo.description && (
            <p className={`mt-1 text-xs line-clamp-2 ${
              todo.completed ? 'text-slate-400 dark:text-slate-600' : 'text-slate-600 dark:text-slate-300'
            }`}>
              {todo.description}
            </p>
          )}

          {/* Bottom Details Row */}
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {getDueDateLabel()}
            <span className="text-xs text-slate-400 dark:text-slate-500">• {todo.category}</span>

            {totalSubtasksCount > 0 && (
              <button
                type="button"
                onClick={() => setShowSubtasks(!showSubtasks)}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
              >
                <CheckSquare className="w-3 h-3" />
                <span>{completedSubtasksCount}/{totalSubtasksCount} Steps</span>
                {showSubtasks ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            )}
          </div>

          {/* Subtasks Collapsible */}
          {showSubtasks && totalSubtasksCount > 0 && (
            <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1.5">
              {todo.subtasks?.map((subtask) => (
                <div
                  key={subtask.id}
                  onClick={() => onToggleSubtask(todo.id, subtask.id)}
                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-indigo-600 transition-colors"
                >
                  <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                    subtask.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                  }`}>
                    {subtask.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                  <span className={subtask.completed ? 'line-through text-slate-400' : ''}>
                    {subtask.title}
                  </span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Hover Actions */}
        <div className="flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onTogglePin(todo.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              todo.pinned
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60'
                : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            title={todo.pinned ? "Unpin task" : "Pin task"}
          >
            <Pin className={`w-3.5 h-3.5 ${todo.pinned ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={() => onEdit(todo)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            title="Edit task"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onDuplicate(todo)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            title="Duplicate task"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onDeleteRequest(todo)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            title="Delete task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
