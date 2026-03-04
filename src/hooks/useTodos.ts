import { arrayMove } from "@dnd-kit/sortable";
import { useState } from "react";
import type { Todo } from "../types/todo";

export function useTodos() {
	const [todos, setTodos] = useState<Todo[]>([]);

	function add(title: string) {
		const trimmed = title.trim();
		if (!trimmed) return;
		setTodos((prev) => [
			...prev,
			{
				id: crypto.randomUUID(),
				title: trimmed,
				completed: false,
				createdAt: Date.now(),
			},
		]);
	}

	function toggle(id: string) {
		setTodos((prev) =>
			prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
		);
	}

	function remove(id: string) {
		setTodos((prev) => prev.filter((t) => t.id !== id));
	}

	function reorder(activeId: string, overId: string) {
		setTodos((prev) => {
			const oldIndex = prev.findIndex((t) => t.id === activeId);
			const newIndex = prev.findIndex((t) => t.id === overId);
			if (oldIndex === -1 || newIndex === -1) return prev;
			return arrayMove(prev, oldIndex, newIndex);
		});
	}

	return { todos, add, toggle, remove, reorder };
}
