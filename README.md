# ⚽ MiFutbolitoFc

> **Tu centro de mando del fútbol:** resultados, tablas, eliminatorias y minijuegos en un solo lugar.

**MiFutbolitoFc** es una aplicación web moderna para seguir de cerca las mejores ligas y competencias de fútbol. Consulta resultados, próximos partidos, tablas de posiciones y biografías de jugadores, todo en Español y en tiempo real.

Los datos provienen de [TheSportsDB](https://www.thesportsdb.com/) y se autotraducen con Google Translate para ofrecerte información de Europa y Colombia sin barreras de idioma.

---

## ✨ Características

- 📅 **Partidos y Resultados** — Champions League, Premier League y Liga BetPlay (Apertura y Finalización).
- 📊 **Tablas Dinámicas** — Formato liguilla estilo Champions con hasta 36 equipos y lógica personalizada.
- 🏆 **Fase Eliminatoria** — Bracket interactivo con llaves generadas dinámicamente (Playoffs, Octavos, Cuartos) y agregación de marcadores.
- ℹ️ **Detalle de Equipos y Jugadores** — Biografías, uniformes e historial de fundación.
- 🕒 **Horarios en tu Zona Horaria** — Adaptación automática para que siempre veas la hora local correcta.
- 🔍 **Buscador Global** — Anti-error 404: fallbacks con plantillas o últimos partidos para encontrar cualquier escuadra mundial.

---

## 🎮 Minijuegos

La sección de juegos tiene **dos modos**: **Champions** 🏆 y **Mundial 2026** 🌍 (activo por defecto).

### 🌍 Modo Mundial 2026

| Juego | Descripción |
|-------|-------------|
| 🏆 **Maestro del Mundial** | Trivia histórica y actual sobre Copas del Mundo y protagonistas rumbo a 2026. |
| 🚩 **Banderazo Mundial** | Adivina la selección por su bandera en 10 segundos por ronda. |
| ⚡ **Sprint Mundial V/F** | Verdadero o Falso: 60 segundos, 3 vidas, máximo puntaje. |
| 📸 **Adivina la Figura por Foto** | Mira la foto y elige al jugador correcto entre 4 opciones (hasta 50 rondas). |
| 🧠 **Adivina la Figura Mundial** | Identifica jugadores por pistas progresivas. Menos pistas = más puntos. |

### 🏆 Modo Champions

| Juego | Descripción |
|-------|-------------|
| 🏆 **Maestro de Champions** | Trivia histórica de la UEFA Champions League. Demuestra tu nivel de leyenda. |
| 🛡️ **Adivina el Escudo** | Escudo de club en sombras — tienes 10 segundos para acertar. |
| 🧠 **Adivina el Jugador por Pistas** | Descubre al futbolista con pistas de posición, nacionalidad, club y más. |

---

## 💻 Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Framework | [Next.js](https://nextjs.org/) (App Router) |
| UI | React |
| Base de Datos | [Neon](https://neon.tech/) (Serverless Postgres) |
| API de Datos | [TheSportsDB](https://www.thesportsdb.com/) |
| Despliegue | [Vercel](https://vercel.com/) |

---

## 🚀 Instalación Local

```bash
# 1. Clona el repositorio
git clone https://github.com/Jonathan-DLC/MiFutbolitoFc.git
cd MiFutbolitoFc

# 2. Instala las dependencias
npm install

# 3. (Opcional) Configura las variables de entorno en .env.local
#    Sin ninguna, la app usa la clave gratuita de TheSportsDB.

# 4. Inicia el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Variables de entorno

| Variable | Para qué sirve |
|----------|----------------|
| `THESPORTSDB_API_KEY` | Clave de TheSportsDB. Si falta se usa la gratuita `123`, que solo permite unas 10 llamadas por minuto y tablas de 5 equipos. |
| `THESPORTSDB_CALLS_PER_MINUTE` | Límite de llamadas por minuto que respeta la app. Por defecto 10 con la clave gratuita y 90 con una premium. |
| `API_FOOTBALL_KEY` | Clave de API-Football para tablas completas y goleadores. Opcional. |
| `API_FOOTBALL_SEASON` | Fija el año de temporada de API-Football (el plan gratuito no incluye la temporada en curso). Opcional. |
| `DATABASE_URL` | Conexión a Neon para el ranking de los juegos y la caché de datos. Opcional. |

Las temporadas se calculan solas según la fecha: no hay que editarlas cada año.

Con la clave gratuita, la primera visita puede mostrar datos incompletos: la app no pasa del límite de llamadas y completa el resto en las siguientes visitas, porque lo ya obtenido queda en caché.

---

## 🌍 Despliegue

MiFutbolitoFc está optimizado para **Vercel**. Solo enlaza el repositorio y configura las variables de entorno — el build de Next.js se ejecuta automáticamente.