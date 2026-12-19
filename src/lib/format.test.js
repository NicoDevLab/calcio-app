import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  formatEuro,
  iniziali,
  migliorMarcatore,
  overall,
  prossimaGiornata,
} from './format.js'

test('formatEuro formatta in euro italiani', () => {
  assert.equal(formatEuro(null), '—')
  assert.match(formatEuro(1500000), /1\.500\.000/)
})

test('overall e la media delle abilita principali', () => {
  const calciatore = {
    abilita: { velocita: 90, tiro: 80, passaggio: 70, dribbling: 80, resistenza: 90, forza: 70 },
  }
  assert.equal(overall(calciatore), 80)
  assert.equal(overall({ abilita: null }), null)
})

test('iniziali prende le prime due parole', () => {
  assert.equal(iniziali('FC Dipinto'), 'FD')
  assert.equal(iniziali('Sporting Litorale'), 'SL')
})

test('prossimaGiornata trova la prima non giocata', () => {
  const partite = [
    { giornata: 7, giocata: true },
    { giornata: 8, giocata: false },
    { giornata: 9, giocata: false },
  ]
  assert.equal(prossimaGiornata(partite), 8)
  assert.equal(prossimaGiornata([{ giornata: 14, giocata: true }]), null)
})

test('migliorMarcatore sceglie chi ha piu goal', () => {
  const calciatori = [{ cognome: 'A', goal: 3 }, { cognome: 'B', goal: 9 }]
  assert.equal(migliorMarcatore(calciatori).cognome, 'B')
})
