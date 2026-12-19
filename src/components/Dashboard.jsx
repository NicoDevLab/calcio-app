import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createCalciatore,
  deleteCalciatore,
  getCalciatori,
  getSquadre,
  updateCalciatore,
} from '../api/calciatori.js'
import CalciatoreCard from './CalciatoreCard.jsx'
import CalciatoreForm from './CalciatoreForm.jsx'
import Classifica from './Classifica.jsx'

const euro = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export default function Dashboard() {
  const [calciatori, setCalciatori] = useState([])
  const [squadre, setSquadre] = useState([])
  const [tab, setTab] = useState('classifica')
  const [squadraId, setSquadraId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [ruolo, setRuolo] = useState('')
  const [sort, setSort] = useState('nome')
  // editing: null = lista, 'new' = creazione, oggetto = modifica
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [calciatoriData, squadreData] = await Promise.all([
        getCalciatori(),
        getSquadre(),
      ])
      setCalciatori(calciatoriData)
      setSquadre(squadreData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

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
      if (editing === 'new') {
        await createCalciatore(data)
      } else {
        await updateCalciatore(editing.id, data)
      }
      setEditing(null)
      await load()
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
    try {
      await deleteCalciatore(calciatore.id)
      await load()
    } catch (err) {
      setError(err.message)
    }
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
      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'classifica'}
          className={tab === 'classifica' ? 'tab tab-active' : 'tab'}
          onClick={() => setTab('classifica')}
        >
          🏆 Classifica
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'rosa'}
          className={tab === 'rosa' ? 'tab tab-active' : 'tab'}
          onClick={() => setTab('rosa')}
        >
          ⚽ Giocatori
        </button>
      </div>

      {loading && <p className="state">Caricamento…</p>}

      {!loading && error && (
        <div className="alert alert-error">
          <p>{error}</p>
          <button type="button" onClick={load}>Riprova</button>
        </div>
      )}

      {!loading && !error && tab === 'classifica' && (
        <Classifica
          squadre={squadre}
          onSelectSquadra={(id) => { setSquadraId(String(id)); setTab('rosa') }}
        />
      )}

      {tab === 'rosa' && (
        <>
      <div className="summary">
        <div><strong>{rosaSelezionata.length}</strong><span>Calciatori</span></div>
        <div><strong>{euro.format(valoreRosa)}</strong><span>Valore rosa</span></div>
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
        <select value={squadraId} onChange={(e) => setSquadraId(e.target.value)}>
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
        <button
          type="button"
          className="button-primary"
          onClick={() => { setFormError(null); setEditing('new') }}
        >
          + Nuovo calciatore
        </button>
      </div>

      {!loading && !error && visible.length === 0 && (
        <p className="state">
          {calciatori.length === 0
            ? 'Nessun calciatore in rosa. Aggiungi il primo con “Nuovo calciatore”.'
            : 'Nessun calciatore corrisponde alla ricerca.'}
        </p>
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
        </>
      )}
    </section>
  )
}
