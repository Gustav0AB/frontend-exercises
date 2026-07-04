# 1. Lista de Tareas (To-Do List) Interactiva — versión React

Mismo enunciado que la versión vanilla (ver [../../../../vanilla-js/01-todo-list/README.md](../../../../vanilla-js/01-todo-list/README.md)), pero implementado como componente de React usando `useState`.

## Pistas específicas de React
- Guarda las tareas en un estado con `useState` (un arreglo de objetos `{ id, texto, completada }`).
- No mutes el arreglo directamente: crea uno nuevo con `map`/`filter` al actualizar el estado.
- El contador de pendientes puede calcularse en cada render a partir del estado (no necesitas guardarlo en otro `useState`).

## Archivo de partida
- `TodoList.jsx`
