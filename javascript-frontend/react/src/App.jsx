import { useState } from "react";
import TodoList from "./exercises/01-todo-list/TodoList.jsx";
import UserForm from "./exercises/02-user-form/UserForm.jsx";
import CountdownTimer from "./exercises/03-countdown-timer/CountdownTimer.jsx";
import PokemonSearch from "./exercises/04-pokemon-search/PokemonSearch.jsx";

const EXERCISES = [
  { id: "todo-list", label: "1. To-Do List", Component: TodoList },
  { id: "user-form", label: "2. Formulario de Usuario", Component: UserForm },
  { id: "countdown", label: "3. Temporizador", Component: CountdownTimer },
  { id: "pokemon", label: "4. Buscador de Pokémon", Component: PokemonSearch },
];

export default function App() {
  const [activeId, setActiveId] = useState(EXERCISES[0].id);
  const active = EXERCISES.find((ex) => ex.id === activeId);
  const ActiveComponent = active.Component;

  return (
    <div style={{ fontFamily: "sans-serif", padding: "1rem" }}>
      <nav style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        {EXERCISES.map((ex) => (
          <button key={ex.id} onClick={() => setActiveId(ex.id)}>
            {ex.label}
          </button>
        ))}
      </nav>
      <ActiveComponent />
    </div>
  );
}
