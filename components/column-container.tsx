"use client";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Column, Task } from "@/types/kanban";
import { TaskCard } from "@/components/task-card";
import { Plus } from "lucide-react";

interface ColumnContainerProps {
  column: Column;
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onAddTask: (columnId: Column["id"]) => void;
}

export function ColumnContainer({
  column,
  tasks,
  onDeleteTask,
  onAddTask,
}: ColumnContainerProps) {
  const taskIds = tasks.map((t) => t.id);

  return (
    <div className="w-80 flex flex-col max-h-full rounded-2xl border border-slate-800 bg-[#0f172a]/70 p-4 shrink-0 shadow-lg">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-slate-200 text-sm tracking-wide">
            {column.title}
          </h3>
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-[11px] font-medium text-slate-400">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(column.id)}
          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Column Tasks List */}
      <div className="flex flex-col gap-3 overflow-y-auto pr-1 flex-1 min-h-[150px]">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={onDeleteTask} />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-800/80 rounded-xl p-6 text-center">
            <p className="text-xs text-slate-600 font-medium">
              No tasks in this column
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
