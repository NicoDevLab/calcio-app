// Funzioni pure condivise dai componenti (testate in format.test.js).

const euroFormatter = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export function formatEuro(value) {
  return value == null ? '—' : euroFormatter.format(value)
}

export const ABILITA_PRINCIPALI = [
  ['velocita', 'Velocità'],
  ['tiro', 'Tiro'],
  ['passaggio', 'Passaggio'],
  ['dribbling', 'Dribbling'],
  ['resistenza', 'Resistenza'],
  ['forza', 'Forza'],
]

export function overall(calciatore) {
  const valori = ABILITA_PRINCIPALI
    .map(([key]) => calciatore.abilita?.[key])
    .filter((v) => v != null)
  if (valori.length === 0) return null
  return Math.round(valori.reduce((sum, v) => sum + v, 0) / valori.length)
}

/** Iniziali per lo stemma della squadra, es. "FC Dipinto" -> "FD". */
export function iniziali(nome) {
  return (nome ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parola) => parola[0].toUpperCase())
    .join('')
}

/** Prossima giornata da giocare, o null se il campionato e finito. */
export function prossimaGiornata(partite) {
  const daGiocare = partite.filter((p) => !p.giocata)
  if (daGiocare.length === 0) return null
  return Math.min(...daGiocare.map((p) => p.giornata))
}

export function migliorMarcatore(calciatori) {
  if (calciatori.length === 0) return null
  return [...calciatori].sort((a, b) => (b.goal ?? 0) - (a.goal ?? 0))[0]
}
