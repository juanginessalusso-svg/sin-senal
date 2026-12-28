// Cuántas partidas se juegan y dónde se traba la gente. Sin cookies, sin datos personales y sin nada que identifique a nadie.
// Usa GoatCounter (goatcounter.com). SITIO es el nombre de la cuenta; vacío, no manda nada.
const SITIO = '';
const publica = /(^|\.)github\.io$|(^|\.)itch\.(io|zone)$|(^|\.)hwcdn\.net$/.test(location.hostname);
const vistos = new Set();

/** Anota que pasó algo, una sola vez por visita. `que` es corto y sin datos de la persona: "termina-mision-fibra". */
export function cuenta(que) {
  if (!SITIO || !publica || navigator.doNotTrack === '1' || navigator.globalPrivacyControl || vistos.has(que)) return;
  vistos.add(que);
  new Image().src = `https://${SITIO}.goatcounter.com/count?${new URLSearchParams({p: que, e: 'true', rnd: Math.random().toString(36).slice(2)})}`;
}
export const activa = !!SITIO;
