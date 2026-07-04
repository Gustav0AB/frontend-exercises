# Retos Frontend - Nivel Junior

Este repositorio contiene 4 ejercicios prácticos para practicar HTML, CSS y JavaScript (con una versión opcional en React). Cada ejercicio tiene su enunciado y un scaffolding vacío (archivos base con comentarios `// TODO`) para que completes tú mismo la lógica.

**No hay código de solución en este repo.** El objetivo es que investigues, pruebes y construyas tu propia versión.

## Cómo trabajar

1. Clona o copia esta carpeta a tu propio repositorio git (o inicializa uno nuevo aquí con `git init`).
2. Crea tu propia rama de trabajo, por ejemplo:
   ```bash
   git checkout -b mi-solucion
   ```
   Trabaja siempre en esa rama (o en una por ejercicio, ej: `solucion/todo-list`). La rama `main`/`master` debe quedarse tal cual está, como punto de partida limpio.
3. Ve al ejercicio que quieras resolver (`vanilla-js/01-todo-list`, `react/src/exercises/01-todo-list`, etc.) y lee su `README.md`.
4. Completa los archivos marcados con `// TODO`. No borres la estructura de archivos, pero sí puedes agregar los tuyos si lo necesitas.
5. Ve haciendo commits pequeños a medida que avanzas:
   ```bash
   git add .
   git commit -m "feat: agrego lógica de checkbox en todo list"
   ```
6. Cuando termines un ejercicio, ábrelo en el navegador (para vanilla-js, doble clic en `index.html`; para React, corre `npm install` y `npm run dev` dentro de `react/`) y pruébalo tú mismo contra los requerimientos del enunciado.

## Ejercicios

| # | Nombre | Vanilla JS | React |
|---|--------|-----------|-------|
| 1 | Lista de Tareas (To-Do List) | [vanilla-js/01-todo-list](vanilla-js/01-todo-list) | [react/src/exercises/01-todo-list](react/src/exercises/01-todo-list) |
| 2 | Formulario de Gestión de Usuario | [vanilla-js/02-user-form](vanilla-js/02-user-form) | [react/src/exercises/02-user-form](react/src/exercises/02-user-form) |
| 3 | Temporizador (Countdown) | [vanilla-js/03-countdown-timer](vanilla-js/03-countdown-timer) | [react/src/exercises/03-countdown-timer](react/src/exercises/03-countdown-timer) |
| 4 | Buscador de Pokémon | [vanilla-js/04-pokemon-search](vanilla-js/04-pokemon-search) | [react/src/exercises/04-pokemon-search](react/src/exercises/04-pokemon-search) |

## Consejo

No hay una única forma correcta de resolver esto. Si te trabas, intenta primero resolverlo por partes (por ejemplo: "primero que se pinte la lista de tareas fija, luego agrego el input, luego el borrado, al final el checkbox"). Es más importante que entiendas cada paso que ir rápido.
