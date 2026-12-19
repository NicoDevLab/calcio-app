import { useMemo, useState } from 'react'
import { formatEuro } from '../lib/format.js'
import CalciatoreCard from './CalciatoreCard.jsx'
import CalciatoreForm from './CalciatoreForm.jsx'

export default function Giocatori({
  squadre,
  calciatori,
  squadraId,
  onSquadraChange,
  onSalva,
  onElimina,
}) {
  const [search, setSearch] = useState('')
  const [ruolo, setRuolo] = useState('')
  const [sort, setSort] = useState('nome')
  // editing: null = lista, 'new' = creazione, oggetto = modifica
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState(null)

  const ruoli = useMemo(
    () => [...new Set(calciatori.map((c) => c.ruolo).filter(Boolean))].sort(),
    [calciatori],
  )

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    const filtered = calciatori.filter((c) => {
      const matchesSearch =
        !term || `${c.nome} ${c.cognome}`.toLowerCase().includes(term)
      const matchesRuolo = !ruolo || c.ruolo === ruolo
      const matchesSquadra = !squadraId || c.squadraId === Number(squadraId)
      return matchesSearch && matchesRuolo && matchesSquadra
    })
    const by = {
      nome: (a, b) => `${a.cognome} ${a.nome}`.localeCompare(`${b.cognome} ${b.nome}`),
      valore: (a, b) => (b.valoreMercato ?? 0) - (a.valoreMercato ?? 0),
      goal: (a, b) => (b.goal ?? 0) - (a.goal ?? 0),
    }
    return [...filtered].sort(by[sort] ?? by.nome)
  }, [calciatori, search, ruolo, sort, squadraId])

  const rosaSelezionata = squadraId
    ? calciatori.filter((c) => c.squadraId === Number(squadraId))
    : calciatori
  const valoreRosa = rosaSelezionata.reduce((sum, c) => sum + (c.valoreMercato ?? 0), 0)
  const goalTotali = rosaSelezionata.reduce((sum, c) => sum + (c.goal ?? 0), 0)
  const infortunati = rosaSelezionata.filter((c) => c.infortunato).length

  async function handleSave(data) {
    setSaving(true)
    setFormError(null)
    try {
      await onSalva(editing === 'new' ? null : editing.id, data)
      setEditing(null)
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(calciatore) {
    const ok = window.confirm(
      `Eliminare ${calciatore.nome} ${calciatore.cognome}?`,
    )
    if (!ok) return
    await onElimina(calciatore.id)
  }

  if (editing) {
    return (
      <CalciatoreForm
        calciatore={editing === 'new' ? null : editing}
        squadre={squadre}
        saving={saving}
        error={formError}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
    )
  }

  return (
    <section>
      <div className="section-head">
        <div>
          <h2>⚽ Giocatori</h2>
          <p>Cerca, confronta e potenzia le rose: giocatori piu forti vincono piu partite.</p>
        </div>
        <button
          type="button"
          className="button-primary"
          onClick={() => { setFormError(null); setEditing('new') }}
        >
          + Nuovo calciatore
        </button>
      </div>

      <div className="summary">
        <div><strong>{rosaSelezionata.length}</strong><span>Calciatori</span></div>
        <div><strong>{formatEuro(valoreRosa)}</strong><span>Valore rosa</span></div>
        <div><strong>{goalTotali}</strong><span>Goal totali</span></div>
        <div><strong>{infortunati}</strong><span>Infortunati</span></div>
      </div>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Cerca per nome o cognome…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={squadraId} onChange={(e) => onSquadraChange(e.target.value)}>
          <option value="">Tutte le squadre</option>
          {squadre.map((s) => (
            <option key={s.id} value={s.id}>{s.nome}</option>
          ))}
        </select>
        <select value={ruolo} onChange={(e) => setRuolo(e.target.value)}>
          <option value="">Tutti i ruoli</option>
          {ruoli.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="nome">Ordina per nome</option>
          <option value="valore">Ordina per valore</option>
          <option value="goal">Ordina per goal</option>
        </select>
      </div>

      {visible.length === 0 && (
        <p className="state">Nessun calciatore corrisponde alla ricerca.</p>
      )}

      <div className="grid">
        {visible.map((calciatore) => (
          <CalciatoreCard
            key={calciatore.id}
            calciatore={calciatore}
            onEdit={(c) => { setFormError(null); setEditing(c) }}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  )
}
