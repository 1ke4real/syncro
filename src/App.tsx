import "./App.css";
import { AddTodoForm } from "./components/AddTodoForm";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";

function App() {
	const { todos, add, toggle, remove, reorder } = useTodos();

	const remaining = todos.filter((t) => !t.completed).length;

	return (
		<div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-start justify-center pt-16 px-4">
			<div className="w-full max-w-lg flex flex-col gap-6">
				<div>
					<h1 className="text-xl font-semibold text-zinc-100 tracking-tight">
						Tâches
					</h1>
					{todos.length > 0 && (
						<p className="text-sm text-zinc-500 mt-0.5">
							{remaining} restante{remaining !== 1 ? "s" : ""} · {todos.length} au total
						</p>
					)}
				</div>

				<AddTodoForm onAdd={add} />

				<TodoList
					todos={todos}
					onToggle={toggle}
					onRemove={remove}
					onReorder={reorder}
				/>
			</div>
		</div>
	);
}

export default App;
