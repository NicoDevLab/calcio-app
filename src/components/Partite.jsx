import { useEffect, useMemo, useState } from 'react'
import { prossimaGiornata } from '../lib/format.js'
import Stemma from './Stemma.jsx'

export default function Partite({ partite, squadre, onGioca, giocando, giornataIniziale }) {
  const prossima = prossimaGiornata(partite)
  const giornate = useMemo(
    () => [...new Set(partite.map((p) => p.giornata))].sort((a, b) => a - b),
    [partite],
  )
  const [giornata, setGiornata] = useState(null)
  // Dopo aver giocato una giornata mostra i suoi risultati, non la prossima.
  useEffect(() => {
    if (giornataIniziale != null) setGiornata(giornataIniziale)
  }, [giornataIniziale])
  const giornataMostrata = giornata ?? prossima ?? giornate[giornate.length - 1]
  const partiteGiornata = partite.filter((p) => p.giornata === giornataMostrata)
  const squadraDi = (id) => squadre.find((s) => s.id === id)

  return (
    <section>
      <div className="section-head">
        <div>
          <h2>📅 Partite</h2>
          <p>Calendario andata e ritorno. Gioca una giornata alla volta e guarda la classifica muoversi.</p>
        </div>
        {prossima != null ? (
          <button type="button" className="button-play" onClick={onGioca} disabled={giocando}>
            {giocando ? '⚽ In corso…' : `▶ Gioca giornata ${prossima}`}
          </button>
        ) : (
          <span className="badge badge-gold">🏆 Campionato finito</span>
        )}
      </div>

      <div className="giornate" role="tablist" aria-label="Giornate">
        {giornate.map((g) => {
          const giocata = partite.some((p) => p.giornata === g && p.giocata)
          return (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={g === giornataMostrata}
              className={g === giornataMostrata ? 'giornata giornata-active' : 'giornata'}
              onClick={() => setGiornata(g)}
            >
              {g}{giocata ? ' ✓' : ''}
            </button>
          )
        })}
      </div>

      <div className="partite-list">
        {partiteGiornata.map((partita) => (
          <article key={partita.id} className="partita">
            <div className="partita-squadra">
              <Stemma squadra={squadraDi(partita.squadraCasaId)} />
              <span>{partita.squadraCasaNome}</span>
            </div>
            <div className="partita-risultato">
              {partita.giocata
                ? <strong>{partita.golCasa} - {partita.golTrasferta}</strong>
                : <span className="vs">vs</span>}
              {partita.marcatori && <small>⚽ {partita.marcatori}</small>}
            </div>
            <div className="partita-squadra partita-trasferta">
              <span>{partita.squadraTrasfertaNome}</span>
              <Stemma squadra={squadraDi(partita.squadraTrasfertaId)} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
