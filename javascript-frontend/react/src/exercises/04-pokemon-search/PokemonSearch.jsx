// Buscador de Pokémon con Navegación — versión React
// Lee el README.md de esta carpeta para el enunciado y pistas.

const API_BASE = "https://pokeapi.co/api/v2/pokemon/";

export default function PokemonSearch() {
  // TODO: estado del texto de búsqueda (useState)

  // TODO: estado del pokémon actual mostrado, o null si no hay ninguno (useState)

  // TODO: estado de carga (useState)

  // TODO: estado de error / "no encontrado" (useState)

  // TODO: función async para buscar un pokémon por nombre o id contra API_BASE,
  // actualizando los estados de loading/error/pokemon según corresponda.

  // TODO: función para buscar el siguiente (id actual + 1) y el anterior (id actual - 1)

  return (
    <div>
      <h2>Buscador de Pokémon</h2>
      {/* TODO: input de búsqueda + botón de buscar */}
      {/* TODO: mensaje de "Cargando..." mientras loading es true */}
      {/* TODO: mensaje de "Pokémon no encontrado" cuando corresponda */}
      {/* TODO: tarjeta con imagen, nombre, tipo(s), peso y altura cuando hay un pokémon cargado */}
      {/* TODO: botones "Anterior" y "Siguiente" */}
    </div>
  );
}
