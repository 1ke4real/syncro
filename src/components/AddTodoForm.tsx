import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface AddTodoFormProps {
	onAdd: (title: string) => void;
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
	const [value, setValue] = useState("");

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (!value.trim()) return;
		onAdd(value);
		setValue("");
	}

	return (
		<form onSubmit={handleSubmit} className="flex gap-2">
			<Input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				placeholder="Ajouter une tâche..."
				className="flex-1"
				autoFocus
			/>
			<Button type="submit" disabled={!value.trim()}>
				Ajouter
			</Button>
		</form>
	);
}
