# 4. Buscador de Pokémon con Navegación — versión React

Mismo enunciado que la versión vanilla (ver [../../../../vanilla-js/04-pokemon-search/README.md](../../../../vanilla-js/04-pokemon-search/README.md)), pero implementado como componente de React.

API base a usar: `https://pokeapi.co/api/v2/pokemon/{nombre-o-id}`

## Pistas específicas de React
- Estados sugeridos: `pokemon` (los datos actuales o `null`), `loading` (boolean), `error` (boolean o mensaje), `query` (texto del input).
- Puedes usar `useEffect` para disparar la búsqueda automáticamente cuando cambie el id actual, o simplemente llamar la función de búsqueda desde los manejadores de los botones — cualquiera de los dos enfoques es válido para este ejercicio.
- Recuerda manejar el caso de error dentro de un `try/catch` alrededor del `fetch`, ya que la promesa de `fetch` no rechaza automáticamente ante un 404.

## Archivo de partida
- `PokemonSearch.jsx`
