import { useState } from 'react'

const RUOLI = [
  'Portiere',
  'Difensore',
  'Terzino',
  'Centrocampista',
  'Ala',
  'Attaccante',
  'Centravanti',
]

const ABILITA = [
  ['velocita', 'Velocità'],
  ['tiro', 'Tiro'],
  ['passaggio', 'Passaggio'],
  ['dribbling', 'Dribbling'],
  ['resistenza', 'Resistenza'],
  ['forza', 'Forza'],
]

function toFormState(calciatore) {
  const base = calciatore ?? {}
  return {
    nome: base.nome ?? '',
    cognome: base.cognome ?? '',
    ruolo: base.ruolo ?? 'Attaccante',
    squadraId: base.squadraId ?? '',
    annoNascita: base.annoNascita ?? '',
    nazionalita: base.nazionalita ?? '',
    stipendio: base.stipendio ?? '',
    valoreMercato: base.valoreMercato ?? '',
    presenze: base.presenze ?? '',
    goal: base.goal ?? '',
    assist: base.assist ?? '',
    contrattoScadenza: base.contrattoScadenza ?? '',
    nazionale: base.nazionale ?? false,
    infortunato: base.infortunato ?? false,
    abilita: Object.fromEntries(
      ABILITA.map(([key]) => [key, base.abilita?.[key] ?? '']),
    ),
  }
}

function numberOrNull(value) {
  return value === '' || value == null ? null : Number(value)
}

export default function CalciatoreForm({ calciatore, squadre = [], saving, error, onSave, onCancel }) {
  const [form, setForm] = useState(() => toFormState(calciatore))

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function setAbilita(field, value) {
    setForm((current) => ({
      ...current,
      abilita: { ...current.abilita, [field]: value },
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const abilita = Object.fromEntries(
      ABILITA.map(([key]) => [key, numberOrNull(form.abilita[key])]),
    )
    onSave({
      nome: form.nome.trim(),
      cognome: form.cognome.trim(),
      ruolo: form.ruolo,
      squadraId: form.squadraId === '' ? null : Number(form.squadraId),
      annoNascita: numberOrNull(form.annoNascita),
      nazionalita: form.nazionalita.trim() || null,
      stipendio: numberOrNull(form.stipendio),
      valoreMercato: numberOrNull(form.valoreMercato),
      presenze: numberOrNull(form.presenze),
      goal: numberOrNull(form.goal),
      assist: numberOrNull(form.assist),
      contrattoScadenza: form.contrattoScadenza || null,
      nazionale: form.nazionale,
      infortunato: form.infortunato,
      abilita: Object.values(abilita).some((v) => v != null) ? abilita : null,
    })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{calciatore ? 'Modifica calciatore' : 'Nuovo calciatore'}</h2>
      {error && <p className="alert alert-error">{error}</p>}

      <div className="form-grid">
        <label>
          Nome *
          <input
            required
            value={form.nome}
            onChange={(e) => setField('nome', e.target.value)}
          />
        </label>
        <label>
          Cognome *
          <input
            required
            value={form.cognome}
            onChange={(e) => setField('cognome', e.target.value)}
          />
        </label>
        <label>
          Ruolo *
          <select value={form.ruolo} onChange={(e) => setField('ruolo', e.target.value)}>
            {RUOLI.map((ruolo) => (
              <option key={ruolo} value={ruolo}>{ruolo}</option>
            ))}
            {!RUOLI.includes(form.ruolo) && (
              <option value={form.ruolo}>{form.ruolo}</option>
            )}
          </select>
        </label>
        <label>
          Squadra
          <select value={form.squadraId} onChange={(e) => setField('squadraId', e.target.value)}>
            <option value="">Senza squadra</option>
            {squadre.map((squadra) => (
              <option key={squadra.id} value={squadra.id}>{squadra.nome}</option>
            ))}
          </select>
        </label>
        <label>
          Anno di nascita
          <input
            type="number"
            min="1900"
            max="2100"
            value={form.annoNascita}
            onChange={(e) => setField('annoNascita', e.target.value)}
          />
        </label>
        <label>
          Nazionalità
          <input
            value={form.nazionalita}
            onChange={(e) => setField('nazionalita', e.target.value)}
          />
        </label>
        <label>
          Scadenza contratto
          <input
            type="date"
            value={form.contrattoScadenza}
            onChange={(e) => setField('contrattoScadenza', e.target.value)}
          />
        </label>
        <label>
          Stipendio annuo (€)
          <input
            type="number"
            min="0"
            step="any"
            value={form.stipendio}
            onChange={(e) => setField('stipendio', e.target.value)}
          />
        </label>
        <label>
          Valore di mercato (€)
          <input
            type="number"
            min="0"
            step="any"
            value={form.valoreMercato}
            onChange={(e) => setField('valoreMercato', e.target.value)}
          />
        </label>
        <label>
          Presenze
          <input
            type="number"
            min="0"
            value={form.presenze}
            onChange={(e) => setField('presenze', e.target.value)}
          />
        </label>
        <label>
          Goal
          <input
            type="number"
            min="0"
            value={form.goal}
            onChange={(e) => setField('goal', e.target.value)}
          />
        </label>
        <label>
          Assist
          <input
            type="number"
            min="0"
            value={form.assist}
            onChange={(e) => setField('assist', e.target.value)}
          />
        </label>
      </div>

      <fieldset>
        <legend>Abilità principali (0-100)</legend>
        <div className="form-grid">
          {ABILITA.map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                type="number"
                min="0"
                max="100"
                value={form.abilita[key]}
                onChange={(e) => setAbilita(key, e.target.value)}
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="checkboxes">
        <label>
          <input
            type="checkbox"
            checked={form.nazionale}
            onChange={(e) => setField('nazionale', e.target.checked)}
          />
          Nazionale
        </label>
        <label>
          <input
            type="checkbox"
            checked={form.infortunato}
            onChange={(e) => setField('infortunato', e.target.checked)}
          />
          Infortunato
        </label>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} disabled={saving}>
          Annulla
        </button>
        <button type="submit" className="button-primary" disabled={saving}>
          {saving ? 'Salvataggio…' : 'Salva'}
        </button>
      </div>
    </form>
  )
}
