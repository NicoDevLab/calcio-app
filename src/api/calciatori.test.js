import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  createCalciatore,
  deleteCalciatore,
  getCalciatori,
  getPartite,
  getSquadre,
  simulaGiornata,
  updateCalciatore,
} from './calciatori.js'

const localStore = new Map()
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key) => localStore.get(key) ?? null,
    setItem: (key, value) => localStore.set(key, value),
  },
})

test('salva i dati localmente e simula un campionato completo', async () => {
  const squadre = await getSquadre()
  const calciatori = await getCalciatori()
  const partite = await getPartite()

  assert.equal(squadre.length, 8)
  assert.equal(calciatori.length, 65)
  assert.equal(partite.length, 56)
  assert.equal(squadre[0].numeroCalciatori, 16)
  assert.equal(squadre.slice(1).every((squadra) => squadra.numeroCalciatori === 7), true)

  const creato = await createCalciatore({
    nome: 'Test',
    cognome: 'Giocatore',
    squadraId: 2,
    ruolo: 'Ala',
  })
  assert.equal((await getSquadre())[1].numeroCalciatori, 8)
  await updateCalciatore(creato.id, { ...creato, cognome: 'Aggiornato' })
  assert.equal(
    (await getCalciatori()).find((calciatore) => calciatore.id === creato.id).cognome,
    'Aggiornato',
  )
  await deleteCalciatore(creato.id)
  assert.equal((await getSquadre())[1].numeroCalciatori, 7)

  for (let giornata = 1; giornata <= 14; giornata += 1) {
    const risultati = await simulaGiornata()
    assert.equal(risultati.length, 4)
    assert(risultati.every((partita) => partita.giocata && partita.giornata === giornata))
  }

  const classificaFinale = await getSquadre()
  assert(classificaFinale.every((squadra) => squadra.partiteGiocate === 14))
  assert.equal(
    classificaFinale.reduce((totale, squadra) => totale + squadra.punti, 0),
    (await getPartite()).reduce(
      (totale, partita) => totale + (partita.golCasa === partita.golTrasferta ? 2 : 3),
      0,
    ),
  )
  assert((await getPartite()).every((partita) => partita.giocata))
  await assert.rejects(simulaGiornata(), /campionato è già terminato/)
})
