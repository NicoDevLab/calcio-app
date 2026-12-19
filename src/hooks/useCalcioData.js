import { useCallback, useEffect, useState } from 'react'
import {
  createCalciatore,
  deleteCalciatore,
  getCalciatori,
  getPartite,
  getSquadre,
  simulaGiornata,
  updateCalciatore,
} from '../api/calciatori.js'

/**
 * Unico punto di accesso ai dati del gioco: carica squadre, calciatori e
 * partite in parallelo e offre le azioni (CRUD giocatori, gioca giornata).
 * Dopo ogni azione ricarica dal backend, cosi lo stato e sempre coerente.
 */
export function useCalcioData() {
  const [squadre, setSquadre] = useState([])
  const [calciatori, setCalciatori] = useState([])
  const [partite, setPartite] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [squadreData, calciatoriData, partiteData] = await Promise.all([
        getSquadre(),
        getCalciatori(),
        getPartite(),
      ])
      setSquadre(squadreData)
      setCalciatori(calciatoriData)
      setPartite(partiteData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const salvaCalciatore = useCallback(
    async (id, data) => {
      if (id == null) {
        await createCalciatore(data)
      } else {
        await updateCalciatore(id, data)
      }
      await load()
    },
    [load],
  )

  const eliminaCalciatore = useCallback(
    async (id) => {
      await deleteCalciatore(id)
      await load()
    },
    [load],
  )

  const giocaGiornata = useCallback(async () => {
    const risultati = await simulaGiornata()
    await load()
    return risultati
  }, [load])

  return {
    squadre,
    calciatori,
    partite,
    loading,
    error,
    load,
    salvaCalciatore,
    eliminaCalciatore,
    giocaGiornata,
  }
}
