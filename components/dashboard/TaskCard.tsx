"use client";
import { motion, Reorder, useDragControls } from "framer-motion";
import { CheckCircle2, Circle, Trash2, GripVertical, Split } from "lucide-react";
import { Task } from "@/store/taskStore";

interface TaskCardProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onChunk?: (task: Task) => void;
    isMinimal?: boolean;
}

export const TaskCard = ({ task, onToggle, onDelete, onChunk, isMinimal }: TaskCardProps) => {
    const controls = useDragControls();

    return (
        <Reorder.Item
            value={task}
            id={task.id}
            dragListener={false}
            dragControls={controls}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileDrag={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
            className={`group relative flex items-center justify-between p-4 rounded-2xl glass-card select-none ${task.completed ? "opacity-40" : ""
                } ${isMinimal ? "py-3" : "py-4"}`}
        >
            <div className="flex items-center gap-3 flex-1">
                <div
                    onPointerDown={(e) => controls.start(e)}
                    className="cursor-grab active:cursor-grabbing text-white/10 group-hover:text-white/30 transition-colors p-1"
                >
                    <GripVertical className="w-4 h-4" />
                </div>

                <button
                    onClick={() => onToggle(task.id)}
                    className="text-white/20 hover:text-neuro-focus-green transition-all hover:scale-110 active:scale-90"
                >
                    {task.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-neuro-focus-green" />
                    ) : (
                        <Circle className="w-6 h-6" />
                    )}
                </button>

                <div className="flex flex-col">
                    <span className={`text-sm font-medium transition-all ${task.completed ? "line-through text-white/40" : "text-white"}`}>
                        {task.title}
                    </span>
                    {task.isStretchGoal && (
                        <span className="text-[10px] text-neuro-flow-purple font-bold uppercase tracking-widest mt-0.5">
                            Stretch Goal
                        </span>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {!task.completed && onChunk && (
                    <button
                        onClick={() => onChunk(task)}
                        className="p-2 hover:bg-cyan-500/10 rounded-lg text-white/20 hover:text-neuro-bright-cyan transition-all"
                        title="Chunk Task"
                    >
                        <Split className="w-4 h-4" />
                    </button>
                )}
                <button
                    onClick={() => onDelete(task.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-white/20 hover:text-neuro-overload-red transition-all"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </Reorder.Item>
    );
};
