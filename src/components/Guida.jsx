const PASSI = [
  {
    icona: '🏠',
    titolo: '1. Parti dalla Home',
    testo: 'La Home ti dice a che punto e la stagione: prossima giornata, prime in classifica e capocannoniere. Da li giochi subito la giornata con il pulsante verde.',
  },
  {
    icona: '📅',
    titolo: '2. Gioca le giornate',
    testo: 'In Partite trovi il calendario completo, andata e ritorno per 14 giornate. Premi "Gioca giornata": i risultati vengono simulati in base alla forza delle rose, con i marcatori di ogni partita.',
  },
  {
    icona: '🏆',
    titolo: '3. Segui la classifica',
    testo: 'La classifica si aggiorna da sola dopo ogni giornata: 3 punti per la vittoria, 1 per il pareggio. A pari punti contano differenza reti e gol fatti. Tocca una squadra per vedere i suoi giocatori.',
  },
  {
    icona: '🛡️',
    titolo: '4. Studia le squadre',
    testo: 'In Squadre confronti le 8 squadre: posizione, valore della rosa e giocatore piu prolifico. Da li entri nella rosa completa.',
  },
  {
    icona: '⚽',
    titolo: '5. Gestisci i giocatori',
    testo: 'In Giocatori cerchi, filtri per squadra e ruolo, ordini per valore o goal. Puoi aggiungere nuovi calciatori, modificare abilita e statistiche o eliminare chi non serve: giocatori piu forti vincono piu partite.',
  },
  {
    icona: '🎯',
    titolo: 'Obiettivo',
    testo: 'Finisci le 14 giornate in testa alla classifica. Potenzia la tua rosa prima delle giornate decisive e tieni d\'occhio gli infortunati.',
  },
]

export default function Guida({ onVai }) {
  return (
    <section>
      <div className="section-head">
        <div>
          <h2>❓ Come si gioca</h2>
          <p>Sei l'allenatore-presidente: fai crescere la rosa e vinci il campionato.</p>
        </div>
      </div>
      <div className="guida-grid">
        {PASSI.map((passo) => (
          <article key={passo.titolo} className="panel guida-passo">
            <span className="guida-icona" aria-hidden="true">{passo.icona}</span>
            <h3>{passo.titolo}</h3>
            <p>{passo.testo}</p>
          </article>
        ))}
      </div>
      <button type="button" className="button-play" onClick={() => onVai('home')}>
        ▶ Inizia a giocare
      </button>
    </section>
  )
}
