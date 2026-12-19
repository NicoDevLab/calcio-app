const SEZIONI = [
  { id: 'home', icona: '🏠', label: 'Home' },
  { id: 'classifica', icona: '🏆', label: 'Classifica' },
  { id: 'partite', icona: '📅', label: 'Partite' },
  { id: 'squadre', icona: '🛡️', label: 'Squadre' },
  { id: 'giocatori', icona: '⚽', label: 'Giocatori' },
  { id: 'guida', icona: '❓', label: 'Come si gioca' },
]

export default function Menu({ sezione, onCambia }) {
  return (
    <nav className="menu" aria-label="Sezioni del gioco">
      <div className="menu-brand">
        <span className="menu-logo">⚽</span>
        <div>
          <strong>Calcio App</strong>
          <span>Il tuo campionato</span>
        </div>
      </div>
      {SEZIONI.map((s) => (
        <button
          key={s.id}
          type="button"
          className={sezione === s.id ? 'menu-item menu-item-active' : 'menu-item'}
          aria-current={sezione === s.id ? 'page' : undefined}
          onClick={() => onCambia(s.id)}
        >
          <span className="menu-icona" aria-hidden="true">{s.icona}</span>
          <span className="menu-label">{s.label}</span>
        </button>
      ))}
    </nav>
  )
}
