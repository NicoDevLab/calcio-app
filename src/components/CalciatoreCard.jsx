const euro = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const ABILITA_PRINCIPALI = [
  ['velocita', 'Velocità'],
  ['tiro', 'Tiro'],
  ['passaggio', 'Passaggio'],
  ['dribbling', 'Dribbling'],
  ['resistenza', 'Resistenza'],
  ['forza', 'Forza'],
]

function formatEuro(value) {
  return value == null ? '—' : euro.format(value)
}

export default function CalciatoreCard({ calciatore, onEdit, onDelete }) {
  const eta = calciatore.annoNascita
    ? new Date().getFullYear() - calciatore.annoNascita
    : null
  const abilita = ABILITA_PRINCIPALI
    .map(([key, label]) => ({ label, value: calciatore.abilita?.[key] }))
    .filter(({ value }) => value != null)
  const overall = abilita.length
    ? Math.round(abilita.reduce((sum, a) => sum + a.value, 0) / abilita.length)
    : null

  return (
    <article className="card">
      <header className="card-header">
        <div>
          <h3>
            {calciatore.nome} {calciatore.cognome}
          </h3>
          <p className="card-subtitle">
            {calciatore.squadraNome ? `${calciatore.squadraNome} · ` : ''}
            {calciatore.ruolo}
            {calciatore.nazionalita ? ` · ${calciatore.nazionalita}` : ''}
            {eta != null ? ` · ${eta} anni` : ''}
          </p>
        </div>
        {overall != null && (
          <div className="overall" title="Media delle abilità principali">
            {overall}
          </div>
        )}
      </header>

      {(calciatore.infortunato || calciatore.nazionale) && (
        <div className="badges">
          {calciatore.infortunato && <span className="badge badge-danger">Infortunato</span>}
          {calciatore.nazionale && <span className="badge badge-info">Nazionale</span>}
        </div>
      )}

      <dl className="stats">
        <div><dt>Presenze</dt><dd>{calciatore.presenze ?? '—'}</dd></div>
        <div><dt>Goal</dt><dd>{calciatore.goal ?? '—'}</dd></div>
        <div><dt>Assist</dt><dd>{calciatore.assist ?? '—'}</dd></div>
        <div><dt>Valore</dt><dd>{formatEuro(calciatore.valoreMercato)}</dd></div>
        <div><dt>Stipendio</dt><dd>{formatEuro(calciatore.stipendio)}</dd></div>
        <div>
          <dt>Contratto</dt>
          <dd>
            {calciatore.contrattoScadenza
              ? new Date(calciatore.contrattoScadenza).toLocaleDateString('it-IT')
              : '—'}
          </dd>
        </div>
      </dl>

      {abilita.length > 0 && (
        <div className="abilities">
          {abilita.map(({ label, value }) => (
            <div className="ability" key={label}>
              <span>{label}</span>
              <div className="ability-bar">
                <div style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
              </div>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}

      <footer className="card-actions">
        <button type="button" onClick={() => onEdit(calciatore)}>
          Modifica
        </button>
        <button
          type="button"
          className="button-danger"
          onClick={() => onDelete(calciatore)}
        >
          Elimina
        </button>
      </footer>
    </article>
  )
}
