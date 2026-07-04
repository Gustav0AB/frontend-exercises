// Temporizador (Countdown) con Control de Estado — versión React
// Lee el README.md de esta carpeta para el enunciado y pistas.

export default function CountdownTimer() {
  // TODO: estado de minutos y segundos iniciales definidos por el usuario (useState)

  // TODO: estado del tiempo restante en segundos totales (useState)

  // TODO: estado que indica si el temporizador está corriendo (useState)

  // TODO: ref para guardar el id del intervalo activo (useRef), para evitar duplicarlo

  // TODO: useEffect que, mientras "corriendo" sea true, reste 1 al tiempo restante cada segundo,
  // y al llegar a 0 detenga el intervalo. No olvides la función de limpieza.

  // TODO: función "iniciar", "pausar" y "reiniciar"

  // TODO: función para formatear segundos totales a "MM:SS"

  return (
    <div>
      <h2>Temporizador</h2>
      {/* TODO: inputs de minutos y segundos */}
      {/* TODO: tiempo restante en formato MM:SS */}
      {/* TODO: botones Iniciar, Pausar, Reiniciar */}
      {/* TODO: mensaje llamativo cuando el tiempo llega a 0 */}
    </div>
  );
}
