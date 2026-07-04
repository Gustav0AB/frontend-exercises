# 3. Temporizador (Countdown) — versión React

Mismo enunciado que la versión vanilla (ver [../../../../vanilla-js/03-countdown-timer/README.md](../../../../vanilla-js/03-countdown-timer/README.md)), pero implementado como componente de React.

## Pistas específicas de React
- Usa `useRef` para guardar el id del intervalo (`setInterval`) — no uses `useState` para esto, porque no necesitas re-renderizar cuando cambia y podrías generar bugs de "closures viejos".
- Usa `useEffect` con una función de limpieza (`return () => clearInterval(...)`) para asegurarte de no dejar intervalos corriendo si el componente se desmonta.
- El tiempo restante sí puede vivir en `useState`, ya que cada segundo necesitas re-renderizar para mostrar el nuevo valor.

## Archivo de partida
- `CountdownTimer.jsx`
