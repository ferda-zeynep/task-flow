export type ColumnId = "todo" | "in-progress" | "done";

export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  columnId: ColumnId;
  title: string;
  description?: string;
  priority: Priority;
  createdAt: string;
}

export interface Column {
  id: ColumnId;
  title: string;
}
