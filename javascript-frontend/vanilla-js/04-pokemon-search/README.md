# 4. Buscador de Pokémon con Navegación

## Descripción
Implementa una aplicación que consuma la [PokeAPI](https://pokeapi.co/) para mostrar un buscador y una tarjeta de información detallada.

API base a usar: `https://pokeapi.co/api/v2/pokemon/{nombre-o-id}`

## Requerimientos específicos
- **Navegación**: Agrega botones de "Anterior" y "Siguiente" que utilicen el ID del Pokémon actual para cargar el anterior o el siguiente en la secuencia numérica.
- **Manejo de estados**: Muestra un spinner o mensaje de "Cargando..." mientras la petición `fetch` está en curso.
- **Visualización**: La tarjeta debe mostrar: Nombre, Tipo(s), Peso, Altura y una imagen (sprite frontal).
- Si el Pokémon no se encuentra (nombre/id inválido), muestra un mensaje amigable: "Pokémon no encontrado".

## Criterios de aceptación
- [ ] Puedo escribir un nombre o número de Pokémon y buscarlo.
- [ ] Mientras se hace la petición, veo un indicador de "Cargando...".
- [ ] Al encontrar el Pokémon, veo su nombre, tipo(s), peso, altura y su imagen.
- [ ] Si busco algo que no existe, veo el mensaje "Pokémon no encontrado" (sin que la app se rompa).
- [ ] El botón "Siguiente" carga el Pokémon con el ID actual + 1.
- [ ] El botón "Anterior" carga el Pokémon con el ID actual - 1 (considera qué pasa en el ID 1, para que no rompa la app).

## Pista de investigación
Investiga la estructura de la respuesta JSON de `https://pokeapi.co/api/v2/pokemon/pikachu` en el navegador o con Postman/curl antes de programar, para saber exactamente en qué campos vienen el tipo, peso, altura e imagen.

## Archivos de partida
- `index.html`
- `style.css`
- `script.js`
