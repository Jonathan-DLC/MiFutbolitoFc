import Image from 'next/image';
import styles from './Scoreboard.module.css';

function hasScore(event) {
  return (
    event?.intHomeScore !== null &&
    event?.intHomeScore !== undefined &&
    event?.intHomeScore !== '' &&
    event?.intAwayScore !== null &&
    event?.intAwayScore !== undefined &&
    event?.intAwayScore !== ''
  );
}

function formatDate(dateEvent) {
  if (!dateEvent) return '';
  return new Date(`${dateEvent}T12:00:00Z`).toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'America/Bogota',
  });
}

function Team({ name, badge, side }) {
  return (
    <div className={`${styles.team} ${side === 'home' ? styles.home : styles.away}`}>
      {badge && (
        <Image
          src={badge}
          alt=""
          width={56}
          height={56}
          className={styles.badge}
          style={{ objectFit: 'contain' }}
        />
      )}
      <span className={styles.teamName}>{name}</span>
    </div>
  );
}

/**
 * Marcador electrónico de tribuna para el partido destacado de la portada.
 * Con marcador muestra el resultado en LED; si el partido no se ha jugado, muestra la fecha.
 */
export default function Scoreboard({ event, competition }) {
  // Sin datos: el tablero queda encendido pero en reposo, en vez de desaparecer.
  if (!event) {
    return (
      <figure className={styles.wrap}>
        <div
          className={styles.board}
          role="img"
          aria-label="No se pudieron cargar los partidos"
        >
          <div className={`${styles.team} ${styles.home}`}>
            <span className={`${styles.teamName} ${styles.idleName}`}>Local</span>
          </div>
          <div className={styles.digits} aria-hidden="true">
            <span className={`${styles.digit} ${styles.idleDigit}`}>-</span>
            <span className={styles.sep}>:</span>
            <span className={`${styles.digit} ${styles.idleDigit}`}>-</span>
          </div>
          <div className={`${styles.team} ${styles.away}`}>
            <span className={`${styles.teamName} ${styles.idleName}`}>Visitante</span>
          </div>
          <p className={styles.idleNote}>
            No pudimos cargar los partidos. Vuelve a intentarlo en unos minutos.
          </p>
        </div>
      </figure>
    );
  }

  const finished = hasScore(event);
  const home = event.strHomeTeam;
  const away = event.strAwayTeam;
  const round = event.intRound ? `, fecha ${event.intRound}` : '';
  const caption = finished
    ? `Último resultado de ${competition}${round}`
    : `Próximo partido de ${competition}${round}`;
  const label = finished
    ? `${home} ${event.intHomeScore}, ${away} ${event.intAwayScore}, final`
    : `${home} contra ${away}, ${formatDate(event.dateEvent)}`;

  return (
    <figure className={styles.wrap}>
      <figcaption className={styles.caption}>{caption}</figcaption>
      <div className={styles.board} role="img" aria-label={label}>
        <Team name={home} badge={event.strHomeTeamBadge} side="home" />
        <div className={styles.digits} aria-hidden="true">
          {finished ? (
            <>
              <span className={`${styles.digit} led`}>{event.intHomeScore}</span>
              <span className={styles.sep}>:</span>
              <span className={`${styles.digit} ${styles.second} led`}>{event.intAwayScore}</span>
            </>
          ) : (
            <span className={`${styles.digit} ${styles.vs} led`}>VS</span>
          )}
        </div>
        <Team name={away} badge={event.strAwayTeamBadge} side="away" />
        <div className={`${styles.status} led`} aria-hidden="true">
          {finished ? 'Final' : formatDate(event.dateEvent)}
        </div>
      </div>
    </figure>
  );
}
