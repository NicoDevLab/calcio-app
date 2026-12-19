import Stemma from './Stemma.jsx'

export default function Classifica({ squadre, onSelectSquadra }) {
  if (squadre.length === 0) {
    return <p className="state">Nessuna squadra in classifica.</p>
  }
  return (
    <div className="classifica-wrap">
      <table className="classifica">
        <thead>
          <tr>
            <th>#</th>
            <th className="squadra">Squadra</th>
            <th title="Punti">Pt</th>
            <th title="Partite giocate">G</th>
            <th title="Vittorie">V</th>
            <th title="Pareggi">P</th>
            <th title="Sconfitte">S</th>
            <th title="Gol fatti">GF</th>
            <th title="Gol subiti">GS</th>
            <th title="Differenza reti">DR</th>
            <th title="Calciatori in rosa">Rosa</th>
          </tr>
        </thead>
        <tbody>
          {squadre.map((squadra) => (
            <tr
              key={squadra.id}
              onClick={() => onSelectSquadra(squadra.id)}
              title={`Vedi la rosa di ${squadra.nome}`}
            >
              <td>{['🥇', '🥈', '🥉'][squadra.posizione - 1] ?? squadra.posizione}</td>
              <td className="squadra">
                <Stemma squadra={squadra} /> <strong>{squadra.nome}</strong>
                {squadra.citta ? <span> · {squadra.citta}</span> : null}
              </td>
              <td className="punti">{squadra.punti}</td>
              <td>{squadra.partiteGiocate}</td>
              <td>{squadra.vittorie}</td>
              <td>{squadra.pareggi}</td>
              <td>{squadra.sconfitte}</td>
              <td>{squadra.golFatti}</td>
              <td>{squadra.golSubiti}</td>
              <td>{squadra.differenzaReti > 0 ? `+${squadra.differenzaReti}` : squadra.differenzaReti}</td>
              <td>{squadra.numeroCalciatori}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="state">Tocca una squadra per vedere i suoi giocatori.</p>
    </div>
  )
}
