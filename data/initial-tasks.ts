import { Task, Column } from "@/types/kanban";

export const initialColumns: Column[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const initialTasks: Task[] = [
  {
    id: "task-1",
    columnId: "todo",
    title: "Design TaskFlow UI Wireframes",
    description: "Create dark mode linear-style wireframes in Figma",
    priority: "high",
    createdAt: "Feb 02",
  },
  {
    id: "task-2",
    columnId: "todo",
    title: "Setup dnd-kit context",
    description: "Configure sensors and collision detection for drag-and-drop",
    priority: "medium",
    createdAt: "Feb 05",
  },
  {
    id: "task-3",
    columnId: "in-progress",
    title: "Implement LocalStorage persistence",
    description: "Sync Kanban state with browser LocalStorage on change",
    priority: "high",
    createdAt: "Feb 10",
  },
  {
    id: "task-4",
    columnId: "done",
    title: "Initialize Next.js 15 repository",
    description: "Setup App Router, Tailwind CSS and TypeScript configuration",
    priority: "low",
    createdAt: "Feb 01",
  },
];
