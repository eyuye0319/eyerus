export type Priority = 'high' | 'medium' | 'low';

export type Category = 
  | 'Work' 
  | 'Personal' 
  | 'Study' 
  | 'Health' 
  | 'Finance' 
  | 'Shopping' 
  | 'Code'
  | 'General';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate?: string; // YYYY-MM-DD
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  subtasks?: Subtask[];
  tags?: string[];
  pinned?: boolean;
}

export type FilterStatus = 'all' | 'active' | 'completed';

export type SortOption = 
  | 'createdAt-desc' 
  | 'createdAt-asc' 
  | 'dueDate-asc' 
  | 'priority-desc' 
  | 'title-asc';

export type ViewMode = 'list' | 'grid';

export type Theme = 'light' | 'dark';

export interface TodoStats {
  total: number;
  completed: number;
  remaining: number;
  completionRate: number;
  highPriority: number;
  overdue: number;
}
