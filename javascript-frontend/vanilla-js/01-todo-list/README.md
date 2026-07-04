# 1. Lista de Tareas (To-Do List) Interactiva

## Descripción
Crea una interfaz donde el usuario pueda agregar tareas mediante un input y un botón. Cada tarea debe mostrarse en una lista con un checkbox a la izquierda y un botón de borrar a la derecha.

## Requerimientos específicos
- **Estado de Tarea**: Al marcar el checkbox, el texto de la tarea debe cambiar visualmente (usa una clase CSS que aplique `text-decoration: line-through` y baje la opacidad).
- **Toggle**: El checkbox debe permitir marcar y desmarcar (quitar el tachado al desmarcar).
- **Contador**: Añade un elemento que muestre cuántas tareas pendientes quedan (ej: "3 tareas pendientes").

## Criterios de aceptación (para que te autoevalúes)
- [ ] Puedo escribir una tarea y agregarla presionando el botón (o Enter).
- [ ] El input se limpia después de agregar la tarea.
- [ ] No se agregan tareas vacías.
- [ ] Cada tarea tiene su checkbox y su botón de borrar, y ambos funcionan de forma independiente por tarea (no afectan a las demás).
- [ ] Marcar el checkbox tacha el texto; desmarcarlo lo destacha.
- [ ] El contador de pendientes se actualiza en tiempo real al agregar, borrar o marcar/desmarcar tareas.

## Archivos de partida
- `index.html`
- `style.css`
- `script.js`

Todos tienen comentarios `// TODO` o `<!-- TODO -->` indicando dónde ir agregando tu código.
