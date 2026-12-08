# API Juego de Adivinanzas

API REST con Node.js y Express para administrar partidas de un juego donde el jugador adivina un número secreto entre 1 y 10.

## Instalación

```bash
npm install
npm start
```

El servidor corre en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/partidas` | Registra una partida. Body: `{ "jugador": "Emilio" }` |
| GET | `/partidas` | Devuelve todas las partidas |
| POST | `/partidas/:id/adivinar` | Intenta adivinar. Body: `{ "numero": 5 }` |

### Reglas de adivinar
- No se puede jugar en partidas `FINALIZADA`.
- Cada intento incrementa `intentos`.
- Si el número es menor: "El número secreto es mayor".
- Si el número es mayor: "El número secreto es menor".
- Si acierta: `estado` cambia a `FINALIZADA` y `ganado` a `true`.
