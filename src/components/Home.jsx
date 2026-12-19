import { migliorMarcatore, prossimaGiornata } from '../lib/format.js'
import Stemma from './Stemma.jsx'

export default function Home({ squadre, calciatori, partite, onGioca, onVai, giocando }) {
  const prossima = prossimaGiornata(partite)
  const partiteProssime = prossima == null
    ? []
    : partite.filter((p) => p.giornata === prossima)
  const capocannoniere = migliorMarcatore(calciatori)
  const squadraDi = (id) => squadre.find((s) => s.id === id)
  const campione = prossima == null ? squadre[0] : null

  return (
    <section className="home">
      <div className="hero">
        <p className="hero-kicker">🏟️ Stagione in corso · 8 squadre · 14 giornate</p>
        <h2>{campione
          ? `🏆 ${campione.nome} campione!`
          : 'Porta la tua squadra al titolo'}</h2>
        <p>
          {campione
            ? 'Il campionato e finito. Guarda la classifica finale e le statistiche dei giocatori.'
            : `Sei alla giornata ${prossima} di 14. Controlla la classifica, studia le rose e gioca la prossima giornata: i risultati dipendono dalla forza dei giocatori.`}
        </p>
        {prossima != null && (
          <button type="button" className="button-play" onClick={onGioca} disabled={giocando}>
            {giocando ? '⚽ Partite in corso…' : `▶ Gioca la giornata ${prossima}`}
          </button>
        )}
      </div>

      <div className="home-grid">
        <article className="panel">
          <header>
            <h3>🏆 Classifica</h3>
            <button type="button" className="link" onClick={() => onVai('classifica')}>Tutta →</button>
          </header>
          <ol className="mini-classifica">
            {squadre.slice(0, 4).map((squadra) => (
              <li key={squadra.id}>
                <span className="mini-pos">{squadra.posizione}</span>
                <Stemma squadra={squadra} />
                <span className="mini-nome">{squadra.nome}</span>
                <strong>{squadra.punti} pt</strong>
              </li>
            ))}
          </ol>
        </article>

        <article className="panel">
          <header>
            <h3>{prossima == null ? '📅 Ultima giornata' : `📅 Giornata ${prossima}`}</h3>
            <button type="button" className="link" onClick={() => onVai('partite')}>Calendario →</button>
          </header>
          <ul className="mini-partite">
            {partiteProssime.map((partita) => (
              <li key={partita.id}>
                <span>{partita.squadraCasaNome}</span>
                <strong>vs</strong>
                <span>{partita.squadraTrasfertaNome}</span>
              </li>
            ))}
            {prossima == null && <li>Campionato concluso 🎉</li>}
          </ul>
        </article>

        <article className="panel panel-gold">
          <header><h3>👟 Capocannoniere</h3></header>
          {capocannoniere ? (
            <p className="capocannoniere">
              <strong>{capocannoniere.nome} {capocannoniere.cognome}</strong>
              <span>{squadraDi(capocannoniere.squadraId)?.nome} · {capocannoniere.goal} goal</span>
            </p>
          ) : (
            <p>Nessun goal ancora.</p>
          )}
          <button type="button" className="link" onClick={() => onVai('giocatori')}>
            Vedi tutti i giocatori →
          </button>
        </article>
      </div>
    </section>
  )
}
