import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { cn } from "../lib/utils";
import type { Todo } from "../types/todo";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";

interface TodoItemProps {
	todo: Todo;
	onToggle: (id: string) => void;
	onRemove: (id: string) => void;
	overlay?: boolean;
}

export function TodoItem({ todo, onToggle, onRemove, overlay }: TodoItemProps) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: todo.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={cn(
				"flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 group",
				isDragging && "opacity-40",
				overlay && "shadow-2xl border-zinc-700",
			)}
		>
			<button
				{...attributes}
				{...listeners}
				className="cursor-grab active:cursor-grabbing text-zinc-600 hover:text-zinc-400 touch-none"
				aria-label="Glisser pour réordonner"
			>
				<GripVertical className="h-4 w-4" />
			</button>

			<Checkbox
				checked={todo.completed}
				onChange={() => onToggle(todo.id)}
				aria-label={todo.completed ? "Marquer comme non terminé" : "Marquer comme terminé"}
			/>

			<span
				className={cn(
					"flex-1 text-sm transition-all",
					todo.completed
						? "line-through text-zinc-500 opacity-60"
						: "text-zinc-100",
				)}
			>
				{todo.title}
			</span>

			<Button
				variant="destructive"
				size="icon"
				onClick={() => onRemove(todo.id)}
				className="opacity-0 group-hover:opacity-100 transition-opacity"
				aria-label="Supprimer la tâche"
			>
				<Trash2 className="h-3.5 w-3.5" />
			</Button>
		</div>
	);
}
