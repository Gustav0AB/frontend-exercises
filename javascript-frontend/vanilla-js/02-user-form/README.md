# 2. Formulario de Gestión de Usuario (Create & Update)

## Descripción
Crea un formulario para gestionar la información de un usuario. Debe tener los campos: Nombre, Email, Edad y Rol (select: Admin, Editor, Viewer).

## Requerimientos específicos
- **Validación**:
  - Nombre: mínimo 3 caracteres.
  - Email: formato válido.
  - Edad: número entre 18 y 99.
- **Modo Edición**: Crea una tabla debajo del formulario que muestre los usuarios agregados. Cada fila debe tener un botón "Editar" que, al presionarlo, rellene el formulario con los datos de ese usuario para permitir su modificación (en vez de crear uno nuevo, debe actualizar el existente).
- **Feedback**: Muestra mensajes de error debajo de cada input si la validación falla, antes de poder guardar.

## Criterios de aceptación
- [ ] Si intento guardar con el nombre vacío o de menos de 3 caracteres, veo un mensaje de error específico debajo del campo Nombre y no se guarda.
- [ ] Si el email no tiene formato válido, veo un mensaje de error debajo del campo Email y no se guarda.
- [ ] Si la edad no es un número entre 18 y 99, veo un mensaje de error debajo del campo Edad y no se guarda.
- [ ] Al guardar un usuario válido, aparece como una fila nueva en la tabla.
- [ ] Al presionar "Editar" en una fila, el formulario se llena con los datos de ese usuario.
- [ ] Si guardo después de editar, se actualiza esa fila (no se crea una nueva).
- [ ] Después de guardar (crear o editar), el formulario se limpia y vuelve a modo "crear".

## Archivos de partida
- `index.html`
- `style.css`
- `script.js`
