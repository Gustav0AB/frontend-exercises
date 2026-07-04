# 2. Formulario de Gestión de Usuario — versión React

Mismo enunciado que la versión vanilla (ver [../../../../vanilla-js/02-user-form/README.md](../../../../vanilla-js/02-user-form/README.md)), pero implementado como componente de React.

## Pistas específicas de React
- Un `useState` para el estado del formulario (`{ nombre, email, edad, rol }`), otro para la lista de usuarios, y otro para los errores de validación.
- Guarda también en el estado si estás en modo "crear" o "editar" (por ejemplo, el `id` del usuario en edición, o `null` si es uno nuevo).
- El botón "Editar" de una fila puede simplemente cargar los datos de ese usuario en el estado del formulario.

## Archivo de partida
- `UserForm.jsx`
