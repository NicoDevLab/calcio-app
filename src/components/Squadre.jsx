import { formatEuro } from '../lib/format.js'
import Stemma from './Stemma.jsx'

export default function Squadre({ squadre, calciatori, onSelectSquadra }) {
  return (
    <section>
      <div className="section-head">
        <div>
          <h2>🛡️ Squadre</h2>
          <p>Le 8 squadre del campionato. Tocca una squadra per vedere la sua rosa.</p>
        </div>
      </div>
      <div className="squadre-grid">
        {squadre.map((squadra) => {
          const rosa = calciatori.filter((c) => c.squadraId === squadra.id)
          const valore = rosa.reduce((sum, c) => sum + (c.valoreMercato ?? 0), 0)
          const migliore = [...rosa].sort((a, b) => (b.goal ?? 0) - (a.goal ?? 0))[0]
          return (
            <button
              key={squadra.id}
              type="button"
              className="squadra-card"
              onClick={() => onSelectSquadra(squadra.id)}
            >
              <div className="squadra-card-head">
                <Stemma squadra={squadra} grande />
                <div>
                  <strong>{squadra.nome}</strong>
                  <span>{squadra.citta} · {squadra.posizione}° in classifica</span>
                </div>
                <span className="squadra-punti">{squadra.punti} pt</span>
              </div>
              <div className="squadra-stats">
                <span>{rosa.length} giocatori</span>
                <span>Valore {formatEuro(valore)}</span>
                <span>{squadra.vittorie}V · {squadra.pareggi}P · {squadra.sconfitte}S</span>
              </div>
              {migliore && (
                <p className="squadra-star">
                  ⭐ {migliore.nome} {migliore.cognome} · {migliore.goal} goal
                </p>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
