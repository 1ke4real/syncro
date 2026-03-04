import {
	DndContext,
	DragOverlay,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import {
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import type { Todo } from "../types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
	todos: Todo[];
	onToggle: (id: string) => void;
	onRemove: (id: string) => void;
	onReorder: (activeId: string, overId: string) => void;
}

export function TodoList({ todos, onToggle, onRemove, onReorder }: TodoListProps) {
	const [activeId, setActiveId] = useState<string | null>(null);

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 5 },
		}),
	);

	function handleDragStart(event: DragStartEvent) {
		setActiveId(event.active.id as string);
	}

	function handleDragEnd(event: DragEndEvent) {
		const { active, over } = event;
		if (over && active.id !== over.id) {
			onReorder(active.id as string, over.id as string);
		}
		setActiveId(null);
	}

	const activeTodo = todos.find((t) => t.id === activeId);

	if (todos.length === 0) {
		return (
			<p className="text-center text-sm text-zinc-600 py-8">
				Aucune tâche. Ajoutez-en une ci-dessus.
			</p>
		);
	}

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCenter}
			onDragStart={handleDragStart}
			onDragEnd={handleDragEnd}
		>
			<SortableContext
				items={todos.map((t) => t.id)}
				strategy={verticalListSortingStrategy}
			>
				<div className="flex flex-col gap-2">
					{todos.map((todo) => (
						<TodoItem
							key={todo.id}
							todo={todo}
							onToggle={onToggle}
							onRemove={onRemove}
						/>
					))}
				</div>
			</SortableContext>

			<DragOverlay>
				{activeTodo ? (
					<TodoItem
						todo={activeTodo}
						onToggle={() => {}}
						onRemove={() => {}}
						overlay
					/>
				) : null}
			</DragOverlay>
		</DndContext>
	);
}
