import Link from 'next/link';
import { connection } from 'next/server';
import {
  LEAGUES,
  getUnifiedStandings,
  getUnifiedLastEvents,
  getUnifiedNextEvents,
} from '@/lib/api-unified';
import MatchCard from '@/components/MatchCard';
import StandingsTable from '@/components/StandingsTable';
import Scoreboard from '@/components/Scoreboard';
import styles from './page.module.css';

export default async function HomePage() {
  // La portada se arma en cada visita en vez de quedar fija desde el build:
  // si TheSportsDB bloquea una vez, la siguiente visita lo vuelve a intentar.
  // Las respuestas de la API siguen en la caché de Next (revalidate en cada fetch).
  await connection();

  const [
    betplayStandings,
    premierStandings,
    championsStandings,
    betplayLastEvents,
    premierLastEvents,
    championsLastEvents,
    betplayNextEvents,
    premierNextEvents,
    championsNextEvents,
  ] = await Promise.all([
    getUnifiedStandings('betplay').catch(() => []),
    getUnifiedStandings('premier').catch(() => []),
    getUnifiedStandings('champions-league').catch(() => []),
    getUnifiedLastEvents('betplay').catch(() => []),
    getUnifiedLastEvents('premier').catch(() => []),
    getUnifiedLastEvents('champions-league').catch(() => []),
    getUnifiedNextEvents('betplay').catch(() => []),
    getUnifiedNextEvents('premier').catch(() => []),
    getUnifiedNextEvents('champions-league').catch(() => []),
  ]);

  // Si la API falló, los próximos partidos pueden venir de un dato guardado:
  // se descartan los que ya se jugaron.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = (events) => events.filter((e) => (e.dateEvent || '') >= today);

  // Partido destacado: el último resultado, priorizando la Liga BetPlay.
  const isFinished = (e) =>
    e?.intHomeScore != null && e.intHomeScore !== '' && e?.intAwayScore != null && e.intAwayScore !== '';
  const featuredCandidates = [
    [betplayLastEvents.find(isFinished), 'la Liga BetPlay'],
    [premierLastEvents.find(isFinished), 'la Premier League'],
    [championsLastEvents.find(isFinished), 'la Champions League'],
    [upcoming(betplayNextEvents)[0], 'la Liga BetPlay'],
    [upcoming(premierNextEvents)[0], 'la Premier League'],
  ];
  const [featured, featuredCompetition] =
    featuredCandidates.find(([event]) => event) || [null, ''];

  const lastEvents = [
    ...betplayLastEvents.slice(0, 3),
    ...premierLastEvents.slice(0, 3),
    ...championsLastEvents.slice(0, 3),
  ];

  const nextEvents = [
    ...upcoming(betplayNextEvents).slice(0, 3),
    ...upcoming(premierNextEvents).slice(0, 3),
    ...upcoming(championsNextEvents).slice(0, 3),
  ];

  return (
    <>
      {/* Hero: marcador del partido destacado */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <Scoreboard event={featured} competition={featuredCompetition} />
          <h1 className={styles.heroTitle}>
            Resultados, tablas y juegos de la Liga BetPlay, la Premier y la Champions
          </h1>
          <div className={styles.heroActions}>
            <a href="#resultados-seccion" className={styles.btnPrimary} id="hero-btn-resultados">
              Ver todos los resultados
            </a>
            <Link href="/juegos" className={styles.btnSecondary} id="hero-btn-jugar">
              Jugar un reto
            </Link>
          </div>
        </div>
      </section>

      {/* Zona de Juegos */}
      <section className={`section ${styles.gamesSection}`}>
        <div className="container">
          <div className="section-title">
            <h2>Juegos</h2>
          </div>
          <div className={styles.gamesPromoGrid}>
            <article className={styles.gamePromoCard}>
              <h3 className={styles.promoTitle}>Modo Mundial</h3>
              <p className={styles.promoDesc}>
                Banderas, fotos de figuras, verdadero o falso y trivia de todas las Copas del Mundo, la de 2026 incluida.
              </p>
              <ul className={styles.promoMiniGamesList}>
                <li>Banderazo</li>
                <li>Verdadero o falso</li>
                <li>¿Quién es por la foto?</li>
                <li>Pistas</li>
              </ul>
              <Link href="/juegos" className={styles.promoBtn}>
                Jugar modo Mundial
              </Link>
            </article>

            <article className={styles.gamePromoCard}>
              <h3 className={styles.promoTitle}>Modo Champions</h3>
              <p className={styles.promoDesc}>
                Escudos de clubes en sombra, trivia histórica de la Champions League y jugadores por pistas.
              </p>
              <ul className={styles.promoMiniGamesList}>
                <li>Adivina el escudo</li>
                <li>Trivia</li>
                <li>Carrera oculta</li>
              </ul>
              <Link href="/juegos" className={styles.promoBtn}>
                Jugar modo Champions
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Punto de anclaje para Resultados */}
      <div id="resultados-seccion" style={{ scrollMarginTop: 'var(--navbar-height)' }} />


      {/* Últimos Resultados */}
      {lastEvents.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-title">
              <h2>Últimos resultados</h2>
            </div>
            <div className={styles.matchGrid}>
              {lastEvents.map((event, i) => (
                <div
                  key={event.idEvent}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <MatchCard event={event} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Próximos Partidos */}
      {nextEvents.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-title">
              <h2>Próximos partidos</h2>
            </div>
            <div className={styles.matchGrid}>
              {nextEvents.map((event, i) => (
                <div
                  key={event.idEvent}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <MatchCard event={event} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tablas de Posiciones */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Tablas de posiciones</h2>
          </div>
          <div className={styles.standingsGrid}>
            {/* BetPlay */}
            <div className={`${styles.standingsBlock} animate-in`}>
              <div className={styles.standingsHeader}>
                <h3>Liga BetPlay</h3>
                <Link href="/liga/betplay" className={styles.viewAll}>
                  Tabla completa
                </Link>
              </div>
              {betplayStandings.length > 0 ? (
                <StandingsTable standings={betplayStandings} compact />
              ) : (
                <p className={styles.noData}>
                  Tabla no disponible en este momento.
                </p>
              )}
            </div>

            {/* Premier League */}
            <div
              className={`${styles.standingsBlock} animate-in animate-in-delay-2`}
            >
              <div className={styles.standingsHeader}>
                <h3>Premier League</h3>
                <Link href="/liga/premier" className={styles.viewAll}>
                  Tabla completa
                </Link>
              </div>
              {premierStandings.length > 0 ? (
                <StandingsTable standings={premierStandings} compact />
              ) : (
                <p className={styles.noData}>
                  Tabla no disponible en este momento.
                </p>
              )}
            </div>

            {/* Champions League */}
            <div
              className={`${styles.standingsBlock} animate-in animate-in-delay-3`}
            >
              <div className={styles.standingsHeader}>
                <h3>Champions League</h3>
                <Link href="/liga/champions-league" className={styles.viewAll}>
                  Tabla completa
                </Link>
              </div>
              {championsStandings.length > 0 ? (
                <StandingsTable standings={championsStandings} compact />
              ) : (
                <p className={styles.noData}>
                  La tabla de la Champions aún no está disponible.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
