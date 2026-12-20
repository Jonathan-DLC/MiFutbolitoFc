/**
 * Temporadas calculadas según la fecha, para no tener que editarlas a mano cada año.
 *
 * - 'european': ligas que van de agosto a mayo (Premier, Champions, La Liga...).
 *   Desde julio ya se consulta la temporada nueva, porque el calendario se publica antes.
 * - 'calendar': ligas de año calendario (Liga BetPlay).
 *
 * Se usa la hora de Colombia para que el cambio de año coincida con el del público.
 */

const TIME_ZONE = 'America/Bogota';

function yearAndMonth(date = new Date()) {
  const [year, month] = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
  })
    .format(date)
    .split('-')
    .map(Number);
  return { year, month };
}

/** Año en que arranca la temporada vigente (formato que usa API-Football). */
export function seasonStartYear(type, date) {
  const { year, month } = yearAndMonth(date);
  if (type === 'calendar') return year;
  return month >= 7 ? year : year - 1;
}

/** Temporada vigente en el formato de TheSportsDB: '2026' o '2026-2027'. */
export function currentSeason(type, date) {
  const start = seasonStartYear(type, date);
  return type === 'calendar' ? String(start) : `${start}-${start + 1}`;
}

/** Temporada anterior a la dada, en el mismo formato. */
export function previousSeason(season) {
  const start = parseInt(String(season).substring(0, 4), 10) - 1;
  return String(season).includes('-') ? `${start}-${start + 1}` : String(start);
}

/**
 * Periodos a consultar, del más reciente al anterior, para buscar resultados.
 * - Ligas europeas: temporada vigente y, si aún no tiene partidos jugados, la anterior.
 * - Liga BetPlay: un año tiene dos torneos (Apertura de enero a junio y Finalización
 *   de julio a diciembre) que TheSportsDB mezcla en las mismas jornadas, así que se
 *   separan por fechas: el semestre en curso y, si no ha empezado, el anterior.
 * Cada periodo trae { season, from, to } con fechas 'AAAA-MM-DD' o null.
 */
export function seasonPeriods(type, date) {
  if (type === 'calendar') {
    const { year, month } = yearAndMonth(date);
    const apertura = (y) => ({ season: String(y), from: `${y}-01-01`, to: `${y}-06-30` });
    const finalizacion = (y) => ({ season: String(y), from: `${y}-07-01`, to: `${y}-12-31` });
    return month <= 6
      ? [apertura(year), finalizacion(year - 1)]
      : [finalizacion(year), apertura(year)];
  }
  const season = currentSeason(type, date);
  return [
    { season, from: null, to: null },
    { season: previousSeason(season), from: null, to: null },
  ];
}
