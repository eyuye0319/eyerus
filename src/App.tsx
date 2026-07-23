import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { 
  TodoItem, 
  FilterStatus, 
  Priority, 
  Category, 
  SortOption, 
  ViewMode, 
  Theme,
  TodoStats 
} from './types/todo';
import { 
  loadTodos, 
  saveTodos, 
  resetToDemoTodos, 
  loadTheme, 
  saveTheme 
} from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatisticsDashboard } from './components/StatisticsDashboard';
import { TodoInputForm } from './components/TodoInputForm';
import { TodoFilterBar } from './components/TodoFilterBar';
import { TodoList } from './components/TodoList';
import { ConfirmationModal } from './components/ConfirmationModal';
import { EditTaskModal } from './components/EditTaskModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export default function App() {
  // Persistence state initialization
  const [todos, setTodos] = useState<TodoItem[]>(() => loadTodos());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());

  // Navigation & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [sortOption, setSortOption] = useState<SortOption>('createdAt-desc');
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  // Mobile sidebar drawer
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Modals state
  const [deletingTask, setDeletingTask] = useState<TodoItem | null>(null);
  const [editingTask, setEditingTask] = useState<TodoItem | null>(null);

  // Sync theme class on <html> element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.colorScheme = theme;
    saveTheme(theme);
  }, [theme]);

  // Sync todos to LocalStorage
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  // Handle Theme Toggle
  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Add Task
  const handleAddTodo = (newTodoData: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) => {
    const newItem: TodoItem = {
      ...newTodoData,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setTodos(prev => [newItem, ...prev]);
  };

  // Toggle Complete Task
  const handleToggleComplete = (id: string) => {
    setTodos(prev => {
      const updated = prev.map(todo => {
        if (todo.id === id) {
          const nextState = !todo.completed;
          return {
            ...todo,
            completed: nextState,
            updatedAt: new Date().toISOString()
          };
        }
        return todo;
      });

      // Celebrate if all tasks completed
      const totalCount = updated.length;
      const completedCount = updated.filter(t => t.completed).length;
      if (totalCount > 0 && completedCount === totalCount) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      return updated;
    });
  };

  // Toggle Pinned Task
  const handleTogglePin = (id: string) => {
    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, pinned: !todo.pinned } : todo))
    );
  };

  // Duplicate Task
  const handleDuplicateTodo = (todo: TodoItem) => {
    const duplicate: TodoItem = {
      ...todo,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      title: `${todo.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: false
    };
    setTodos(prev => [duplicate, ...prev]);
  };

  // Delete Request
  const handleDeleteRequest = (todo: TodoItem) => {
    setDeletingTask(todo);
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    if (deletingTask) {
      setTodos(prev => prev.filter(t => t.id !== deletingTask.id));
      setDeletingTask(null);
    }
  };

  // Save Edit
  const handleSaveEdit = (updatedTodo: TodoItem) => {
    setTodos(prev => prev.map(t => (t.id === updatedTodo.id ? updatedTodo : t)));
    setEditingTask(null);
  };

  // Toggle Subtask
  const handleToggleSubtask = (todoId: string, subtaskId: string) => {
    setTodos(prev =>
      prev.map(todo => {
        if (todo.id === todoId && todo.subtasks) {
          const updatedSubtasks = todo.subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          return {
            ...todo,
            subtasks: updatedSubtasks,
            updatedAt: new Date().toISOString()
          };
        }
        return todo;
      })
    );
  };

  // Clear Completed
  const handleClearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.completed));
  };

  // Mark All Completed
  const handleMarkAllCompleted = () => {
    setTodos(prev =>
      prev.map(t => ({
        ...t,
        completed: true,
        updatedAt: new Date().toISOString()
      }))
    );
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 }
    });
  };

  // Reset Demo Dataset
  const handleResetDemo = () => {
    const demo = resetToDemoTodos();
    setTodos(demo);
  };

  // Import JSON Dataset
  const handleImportTodos = (imported: TodoItem[]) => {
    setTodos(imported);
  };

  // Compute Overall Statistics
  const stats: TodoStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const remaining = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const highPriority = todos.filter(t => !t.completed && t.priority === 'high').length;
    
    const todayStr = new Date().toISOString().split('T')[0];
    const overdue = todos.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;

    return { total, completed, remaining, completionRate, highPriority, overdue };
  }, [todos]);

  // Compute Category Item Counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    todos.forEach(todo => {
      counts[todo.category] = (counts[todo.category] || 0) + 1;
    });
    return counts;
  }, [todos]);

  // Filtering & Sorting
  const filteredAndSortedTodos = useMemo(() => {
    return todos
      .filter(todo => {
        // Status Filter
        if (statusFilter === 'active' && todo.completed) return false;
        if (statusFilter === 'completed' && !todo.completed) return false;

        // Priority Filter
        if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false;

        // Category Filter
        if (categoryFilter !== 'all' && todo.category !== categoryFilter) return false;

        // Search Query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const titleMatch = todo.title.toLowerCase().includes(q);
          const descMatch = todo.description?.toLowerCase().includes(q);
          const tagMatch = todo.tags?.some(t => t.toLowerCase().includes(q));
          const catMatch = todo.category.toLowerCase().includes(q);
          if (!titleMatch && !descMatch && !tagMatch && !catMatch) return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Pinned on top
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;

        const priorityWeight = { high: 3, medium: 2, low: 1 };

        switch (sortOption) {
          case 'createdAt-desc':
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          case 'createdAt-asc':
            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          case 'dueDate-asc':
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return a.dueDate.localeCompare(b.dueDate);
          case 'priority-desc':
            return priorityWeight[b.priority] - priorityWeight[a.priority];
          case 'title-asc':
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
  }, [todos, statusFilter, priorityFilter, categoryFilter, searchQuery, sortOption]);

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 overflow-hidden">
      
      {/* Sidebar navigation */}
      <Sidebar
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        categoryCounts={categoryCounts}
        stats={stats}
        todos={todos}
        onResetDemo={handleResetDemo}
        onImportClick={() => {
          document.getElementById('header-file-input')?.click();
        }}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Dashboard */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header */}
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          todos={todos}
          onImportTodos={handleImportTodos}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        {/* Dashboard Workspace */}
        <div className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Top Statistics Cards */}
          <StatisticsDashboard stats={stats} />

          {/* New Task Creation Box */}
          <TodoInputForm onAddTodo={handleAddTodo} />

          {/* Filter Bar */}
          <TodoFilterBar
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            sortOption={sortOption}
            onSortChange={setSortOption}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            totalFilteredCount={filteredAndSortedTodos.length}
            onClearFilters={() => {
              setPriorityFilter('all');
              setCategoryFilter('all');
            }}
          />

          {/* Task List / Grid */}
          <TodoList
            todos={filteredAndSortedTodos}
            onToggleComplete={handleToggleComplete}
            onTogglePin={handleTogglePin}
            onEdit={(todo) => setEditingTask(todo)}
            onDuplicate={handleDuplicateTodo}
            onDeleteRequest={handleDeleteRequest}
            onToggleSubtask={handleToggleSubtask}
            onClearCompleted={handleClearCompleted}
            onMarkAllCompleted={handleMarkAllCompleted}
            onResetDemo={handleResetDemo}
            viewMode={viewMode}
            totalUnfilteredCount={todos.length}
          />

          {/* Footer */}
          <DeveloperFooter />

        </div>

      </main>

      {/* Modals */}
      <ConfirmationModal
        isOpen={!!deletingTask}
        todo={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
      />

      <EditTaskModal
        isOpen={!!editingTask}
        todo={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveEdit}
      />

    </div>
  );
}
