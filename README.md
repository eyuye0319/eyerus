# Wubgzer Todo — Portfolio Task Management Web Application

> A modern, feature-rich productivity and task management web application designed for software engineering portfolios.

Built by **Wubgzer Alemayehu**

---

## 🌟 Project Overview

**Wubgzer Todo** is a high-performance, responsive Single-Page Application (SPA) designed to showcase modern frontend architecture using React 19, TypeScript, Tailwind CSS, and LocalStorage persistence.

The application combines minimalist, accessible UI/UX with rich organizational capabilities including task priorities, category tagging, due date tracking, subtask checklists, real-time search and filter controls, statistical analytics dashboards, and JSON backup/restore functionality.

---

## ✨ Key Features

### 1. Core Task Management
- **Task Creation & Editing**: Quickly create tasks with titles, descriptions, due dates, categories, priorities, and subtasks.
- **Status Toggling**: Mark tasks as completed or active with instant visual feedback and celebratory milestone animations.
- **Task Duplication**: Easily duplicate tasks with a single click.
- **Pinning**: Pin critical tasks to the top of your list for immediate visibility.
- **Delete Confirmation Modal**: Accessible safety dialog before deleting tasks to prevent accidental data loss.

### 2. Advanced Organization
- **Priority Matrix**: High (🔴), Medium (🟡), and Low (🟢) priority indicators.
- **Category Tagging**: Work, Personal, Study, Health, Finance, Shopping, Code, and General tags.
- **Due Date Tracking**: Smart date status detection for *Today*, *Tomorrow*, and *Overdue* alerts.
- **Subtask Checklists**: Break down complex tasks into manageable steps with progress counters.

### 3. Productivity Statistics Dashboard
- Real-time progress bar with completion percentage calculation.
- Quick counters for **Total Tasks**, **Completed Tasks**, **Remaining Tasks**, and **High Priority items**.
- Automatic confetti milestone triggers upon 100% completion.

### 4. Search, Filtering & View Modes
- **Real-time Search**: Search tasks instantly by title, description, or category tags.
- **Multi-criteria Filters**: Filter by completion status (All, Active, Completed), priority level, and category.
- **Sorting Options**: Sort by Newest First, Oldest First, Due Date, Priority, or Alphabetical.
- **Layout Toggle**: Seamlessly switch between List View and Grid View.

### 5. Persistence & Data Management
- **LocalStorage Integration**: Automatic client-side saving ensures zero data loss upon browser refresh.
- **JSON Backup & Restore**: Export your task database to a clean JSON file or import backups anytime.
- **Pre-populated Demo Data**: Instant dataset loading for portfolio reviewers to test all features immediately.

### 6. Design & Accessibility
- **Dark & Light Mode**: Toggle between crisp light and dark UI themes with persistent preference storage.
- **Responsive Layout**: Designed mobile-first for flawless scaling across phones, tablets, and wide desktop displays.
- **Smooth Animations**: Animated list transitions powered by `motion/react`.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.react.dev/)
- **Animations**: [Motion / React](https://motion.dev/)
- **Celebrations**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Build Tool**: [Vite 6](https://vitejs.dev/)

---

## 🚀 Installation & Setup

To run **Wubgzer Todo** locally on your machine:

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- `npm` or `yarn`

### Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/wubgzer/wubgzer-todo.git
   cd wubgzer-todo
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000` to view the running app.

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📸 Application Layout Preview

```
+-------------------------------------------------------------------------+
| [✓] Wubgzer Todo  (Built by Wubgzer Alemayehu)   [Demo] [Backup] [🌙/☀️] |
+-------------------------------------------------------------------------+
|                                                                         |
|  📊 PRODUCTIVITY OVERVIEW                                               |
|  Completion Rate: 75% [==========================-------]               |
|  [ Total: 8 ]   [ Completed: 6 ]   [ Remaining: 2 ]   [ High: 1 ]      |
|                                                                         |
|  ➕ WHAT NEEDS TO BE DONE TODAY? [Add Task]                              |
|  Priority: [Low] [Medium] [High] | Category: [Work ▾]                   |
|                                                                         |
|  🔍 Search tasks...  [ All | Active | Completed ]  [Priority ▾] [List/Grid]|
|                                                                         |
|  📌 Complete Wubgzer Todo Application                     [🔴 High]      |
|     Ensure dark mode, statistics, subtasks, and storage work.           |
|     [✓] 3/4 Subtasks | 🏷️ Code | 📅 Due Today                       |
|                                                                         |
|  ☐ Order ergonomic desk accessories                      [🟢 Low]       |
|     [🏷️ Shopping] [📅 Due Jul 25]                                        |
|                                                                         |
+-------------------------------------------------------------------------+
| Built with React & TypeScript by Wubgzer Alemayehu                       |
+-------------------------------------------------------------------------+
```

---

## 🔮 Future Improvements

- [ ] Add drag-and-drop reordering for manual task prioritization.
- [ ] Integration with Web Push Notifications for due date reminders.
- [ ] Voice input support for rapid hands-free task creation.
- [ ] Cloud synchronization with Firebase Firestore for multi-device sync.

---

## 👤 Author

**Wubgzer Alemayehu**
- Portfolio: Wubgzer Alemayehu
- Role: Full Stack / Frontend Software Engineer
- Tech Focus: React, TypeScript, Node.js, UI/UX Engineering
