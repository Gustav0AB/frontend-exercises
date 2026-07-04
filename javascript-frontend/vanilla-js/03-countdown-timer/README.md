# 3. Temporizador (Countdown) con Control de Estado

## Descripción
Construye una herramienta de cronómetro regresivo donde el usuario defina los segundos de inicio.

## Requerimientos específicos
- **Inputs**: Dos campos: uno para "Minutos" y otro para "Segundos".
- **Controles**: Tres botones: "Iniciar", "Pausar" y "Reiniciar" (a su estado inicial).
- **Lógica**:
  - Si el usuario presiona "Iniciar" mientras el temporizador ya está corriendo, no debe duplicar el intervalo (cuidado con `setInterval`/`clearInterval`).
  - Al llegar a 00:00, el contador debe detenerse y mostrar un mensaje visual llamativo.

## Criterios de aceptación
- [ ] Puedo definir minutos y segundos de inicio antes de arrancar.
- [ ] Al presionar "Iniciar", el tiempo empieza a bajar cada segundo y se muestra en formato `MM:SS`.
- [ ] Si presiono "Iniciar" varias veces seguidas, el conteo NO se acelera (no hay intervalos duplicados).
- [ ] "Pausar" detiene el conteo sin perder el tiempo restante; si vuelvo a presionar "Iniciar", continúa desde donde iba.
- [ ] "Reiniciar" vuelve el temporizador al valor inicial definido en los inputs y lo detiene.
- [ ] Al llegar a 00:00, se detiene solo y aparece un mensaje visual claro (ej: cambio de color, texto grande tipo "¡Tiempo terminado!").

## Archivos de partida
- `index.html`
- `style.css`
- `script.js`
