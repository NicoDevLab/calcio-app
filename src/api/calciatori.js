const STORAGE_KEY = 'calcio-app-game-v1'

const SQUADRE_INIZIALI = [
  ['FC Dipinto', 'Napoli'],
  ['Real Aurora', 'Milano'],
  ['Atletico Verde', 'Torino'],
  ['Sporting Litorale', 'Genova'],
  ['Olympia Nord', 'Bologna'],
  ['Borgo United', 'Firenze'],
  ['Villa Serena', 'Verona'],
  ['Porto Vecchio', 'Palermo'],
]

const ROSA_INIZIALE = [
  ['Alessandro', 'Neri', 'Portiere', 1999, 1200000, 15000000, 26, 0, 0, '2029-06-30', false, false, 55, 30, 70, 45, 80, 85],
  ['Giovanni', 'Verdi', 'Difensore', 1996, 1500000, 18000000, 22, 2, 1, '2026-06-30', false, true, 72, 55, 76, 64, 86, 90],
  ['Matteo', 'Ricci', 'Difensore', 1998, 1800000, 24000000, 25, 3, 2, '2028-06-30', true, false, 76, 58, 80, 68, 88, 89],
  ['Simone', 'Greco', 'Difensore', 2001, 900000, 14000000, 20, 1, 3, '2028-06-30', false, false, 82, 52, 78, 72, 90, 80],
  ['Davide', 'Marino', 'Terzino', 1997, 1100000, 12000000, 24, 1, 7, '2027-06-30', false, false, 88, 60, 82, 78, 92, 74],
  ['Luca', 'Bianchi', 'Centrocampista', 2000, 2200000, 30000000, 26, 5, 11, '2027-06-30', true, false, 78, 74, 92, 84, 88, 72],
  ['Andrea', 'Conti', 'Centrocampista', 1999, 1600000, 20000000, 25, 4, 6, '2028-06-30', false, false, 74, 72, 88, 80, 90, 78],
  ['Federico', 'Gallo', 'Centrocampista', 2002, 800000, 16000000, 18, 6, 4, '2029-06-30', false, false, 84, 80, 82, 86, 84, 68],
  ['Tommaso', 'Riva', 'Ala', 2003, 700000, 18000000, 21, 7, 8, '2029-06-30', false, false, 93, 78, 80, 90, 82, 62],
  ['Marco', 'Rossi', 'Attaccante', 1998, 3500000, 45000000, 24, 18, 6, '2028-06-30', true, false, 91, 89, 78, 87, 84, 76],
  ['Lorenzo', 'Vitale', 'Centravanti', 2001, 2000000, 28000000, 23, 14, 3, '2028-06-30', true, false, 84, 88, 72, 80, 86, 88],
  ['Gabriel', 'Santos', 'Ala', 2000, 2400000, 35000000, 25, 11, 10, '2027-06-30', true, false, 94, 82, 84, 93, 80, 66],
  ['Stefano', 'Bruno', 'Portiere', 2004, 300000, 4000000, 4, 0, 0, '2028-06-30', false, false, 52, 25, 62, 40, 76, 78],
  ['Paolo', 'Ferri', 'Difensore', 2002, 500000, 7000000, 12, 0, 1, '2028-06-30', false, false, 78, 48, 72, 66, 84, 84],
  ['Riccardo', 'Serra', 'Centrocampista', 2004, 400000, 9000000, 10, 2, 3, '2029-06-30', false, false, 82, 70, 84, 82, 80, 64],
  ['Nicola', 'Dipinto', 'Attaccante', 1995, 1000000, 10000000, 15, 9, 9, '2030-06-30', false, false, 88, 90, 90, 88, 85, 80],
]

const NOMI = [
  'Marco', 'Luca', 'Andrea', 'Matteo', 'Davide', 'Simone', 'Federico',
  'Alessandro', 'Giovanni', 'Stefano', 'Paolo', 'Riccardo', 'Tommaso', 'Lorenzo',
]
const COGNOMI = [
  'Fontana', 'Moretti', 'Barbieri', 'Rinaldi', 'Caruso', 'Ferrara', 'Leone',
  'Mancini', 'Villa', 'Costa', 'Giordano', 'Mazza', 'Testa', 'Palumbo', 'Sanna',
  'Farina', 'Rizzi', 'Monti', 'Gatti', 'Pellegrini', 'Valente', 'Donati', 'Piras',
  'Sorrentino', 'Bianco', 'Longo', 'Gentile', 'Martini', 'De Luca', 'Morelli',
  'Grassi', 'Marchetti', 'Messina', 'Sala', 'Ferretti', 'Coppola', "D'Angelo",
  'Marini', 'Fabbri', 'Silvestri', 'Bernardi', 'Pagano', 'Ruggiero', 'Santoro',
  'Amato', 'Conte', 'Ferraro', 'Bellini', 'Basile',
]
const RUOLI = [
  'Portiere', 'Difensore', 'Difensore', 'Centrocampista',
  'Centrocampista', 'Ala', 'Attaccante',
]

function limitaAbilita(value) {
  return Math.max(35, Math.min(95, value))
}

function creaCalciatore(
  [nome, cognome, ruolo, annoNascita, stipendio, valoreMercato, presenze, goal,
    assist, contrattoScadenza, nazionale, infortunato, velocita, tiro,
    passaggio, dribbling, resistenza, forza],
  id,
  squadra,
) {
  return {
    id,
    squadraId: squadra.id,
    squadraNome: squadra.nome,
    nome,
    cognome,
    ruolo,
    annoNascita,
    nazionalita: 'Italia',
    stipendio,
    valoreMercato,
    presenze,
    goal,
    assist,
    contrattoScadenza,
    nazionale,
    infortunato,
    abilita: { velocita, tiro, passaggio, dribbling, resistenza, forza },
  }
}

function creaRosaAvversaria(squadra, indiceSquadra) {
  const rosa = []
  const base = 84 - indiceSquadra * 3

  for (let i = 0; i < RUOLI.length; i += 1) {
    const n = (indiceSquadra - 1) * RUOLI.length + i
    const ruolo = RUOLI[i]
    const variazione = (n * 7) % 9 - 4
    rosa.push([
      NOMI[n % NOMI.length],
      COGNOMI[n % COGNOMI.length],
      ruolo,
      1995 + (n % 10),
      300000 + (base - 60) * 40000,
      Math.max(1, base - 55) * 400000,
      10 + (n % 6),
      ruolo === 'Attaccante' || ruolo === 'Ala' ? 3 + (n % 7) : n % 3,
      n % 6,
      '2027-06-30',
      false,
      n % 17 === 0,
      limitaAbilita(base + variazione),
      limitaAbilita(base - 4 + variazione),
      limitaAbilita(base - 2 - variazione),
      limitaAbilita(base - 3 + variazione),
      limitaAbilita(base + 2),
      limitaAbilita(base - 5 - variazione),
    ])
  }

  return rosa
}

function creaCalendario(squadre) {
  const rotazione = squadre.map((squadra) => squadra.id)
  const andata = []
  let id = 1

  for (let giornata = 1; giornata <= 7; giornata += 1) {
    for (let indice = 0; indice < rotazione.length / 2; indice += 1) {
      let squadraCasaId = rotazione[indice]
      let squadraTrasfertaId = rotazione[rotazione.length - 1 - indice]
      if ((giornata + indice) % 2 === 0) {
        const squadraTemporanea = squadraCasaId
        squadraCasaId = squadraTrasfertaId
        squadraTrasfertaId = squadraTemporanea
      }
      andata.push({ giornata, squadraCasaId, squadraTrasfertaId, id: id++ })
    }

    const resto = rotazione.slice(1)
    resto.unshift(resto.pop())
    rotazione.splice(1, rotazione.length - 1, ...resto)
  }

  const partite = [...andata]
  andata.forEach((partita) => {
    partite.push({
      giornata: partita.giornata + 7,
      squadraCasaId: partita.squadraTrasfertaId,
      squadraTrasfertaId: partita.squadraCasaId,
      id: id++,
    })
  })

  return partite.map((partita) => {
    const squadraCasa = squadre.find((squadra) => squadra.id === partita.squadraCasaId)
    const squadraTrasferta = squadre.find(
      (squadra) => squadra.id === partita.squadraTrasfertaId,
    )
    return {
      ...partita,
      squadraCasaNome: squadraCasa.nome,
      squadraTrasfertaNome: squadraTrasferta.nome,
      golCasa: null,
      golTrasferta: null,
      marcatori: null,
      giocata: false,
    }
  })
}

function creaDatiIniziali() {
  const squadre = SQUADRE_INIZIALI.map(([nome, citta], index) => ({
    id: index + 1,
    posizione: index + 1,
    nome,
    citta,
    punti: 0,
    partiteGiocate: 0,
    vittorie: 0,
    pareggi: 0,
    sconfitte: 0,
    golFatti: 0,
    golSubiti: 0,
    differenzaReti: 0,
    numeroCalciatori: 0,
  }))

  const calciatori = ROSA_INIZIALE.map((giocatore, index) =>
    creaCalciatore(giocatore, index + 1, squadre[0]),
  )

  for (let index = 1; index < squadre.length; index += 1) {
    creaRosaAvversaria(squadre[index], index).forEach((giocatore) => {
      calciatori.push(creaCalciatore(giocatore, calciatori.length + 1, squadre[index]))
    })
  }

  return { squadre, calciatori, partite: creaCalendario(squadre) }
}

function salvaDati(dati) {
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(dati))
  } catch {
    throw new Error('Impossibile salvare i dati in questo browser. Controlla lo spazio disponibile.')
  }
}

function leggiDati() {
  let valore
  try {
    valore = globalThis.localStorage.getItem(STORAGE_KEY)
  } catch {
    throw new Error('Impossibile leggere i dati salvati in questo browser.')
  }

  if (valore === null) {
    const dati = creaDatiIniziali()
    salvaDati(dati)
    return dati
  }

  try {
    const dati = JSON.parse(valore)
    if (
      !Array.isArray(dati.squadre) ||
      !Array.isArray(dati.calciatori) ||
      !Array.isArray(dati.partite)
    ) {
      throw new Error()
    }
    return dati
  } catch {
    throw new Error('I dati salvati non sono validi. Cancella i dati del sito per ripristinare l’app.')
  }
}

function calciatoriConSquadra(dati) {
  return dati.calciatori.map((calciatore) => ({
    ...calciatore,
    squadraNome:
      dati.squadre.find((squadra) => squadra.id === calciatore.squadraId)?.nome ?? null,
  }))
}

function aggiornaClassifica(squadre) {
  const ordinate = [...squadre].sort(
    (a, b) =>
      b.punti - a.punti ||
      b.differenzaReti - a.differenzaReti ||
      b.golFatti - a.golFatti ||
      a.nome.localeCompare(b.nome),
  )
  ordinate.forEach((squadra, index) => {
    squadra.posizione = index + 1
  })
}

function forzaRosa(dati, squadraId) {
  const rosa = dati.calciatori.filter((calciatore) => calciatore.squadraId === squadraId)
  if (rosa.length === 0) return 50
  const overall = rosa.map((calciatore) => {
    const abilita = Object.values(calciatore.abilita ?? {}).filter(Number.isFinite)
    return abilita.length
      ? abilita.reduce((sum, valore) => sum + valore, 0) / abilita.length
      : 50
  })
  return overall.reduce((sum, valore) => sum + valore, 0) / overall.length
}

function simulaGol(dati, squadraId, vantaggioCasa) {
  const forza = forzaRosa(dati, squadraId)
  return Math.max(
    0,
    Math.min(5, Math.floor(Math.random() * 3 + (forza - 75) / 25 + vantaggioCasa)),
  )
}

function registraMarcatori(dati, squadraId, quanti, marcatori) {
  const rosa = dati.calciatori.filter((calciatore) => calciatore.squadraId === squadraId)
  for (let i = 0; i < quanti && rosa.length > 0; i += 1) {
    const calciatore = rosa[Math.floor(Math.random() * rosa.length)]
    calciatore.goal = (calciatore.goal ?? 0) + 1
    const nome = `${calciatore.nome} ${calciatore.cognome}`
    marcatori.set(nome, (marcatori.get(nome) ?? 0) + 1)
  }
}

function aggiornaRisultato(dati, partita) {
  const golCasa = simulaGol(dati, partita.squadraCasaId, 0.2)
  const golTrasferta = simulaGol(dati, partita.squadraTrasfertaId, 0)
  const marcatori = new Map()
  registraMarcatori(dati, partita.squadraCasaId, golCasa, marcatori)
  registraMarcatori(dati, partita.squadraTrasfertaId, golTrasferta, marcatori)

  const squadraCasa = dati.squadre.find((squadra) => squadra.id === partita.squadraCasaId)
  const squadraTrasferta = dati.squadre.find(
    (squadra) => squadra.id === partita.squadraTrasfertaId,
  )
  squadraCasa.partiteGiocate += 1
  squadraTrasferta.partiteGiocate += 1
  squadraCasa.golFatti += golCasa
  squadraCasa.golSubiti += golTrasferta
  squadraTrasferta.golFatti += golTrasferta
  squadraTrasferta.golSubiti += golCasa
  squadraCasa.differenzaReti = squadraCasa.golFatti - squadraCasa.golSubiti
  squadraTrasferta.differenzaReti =
    squadraTrasferta.golFatti - squadraTrasferta.golSubiti

  if (golCasa > golTrasferta) {
    squadraCasa.vittorie += 1
    squadraCasa.punti += 3
    squadraTrasferta.sconfitte += 1
  } else if (golCasa < golTrasferta) {
    squadraTrasferta.vittorie += 1
    squadraTrasferta.punti += 3
    squadraCasa.sconfitte += 1
  } else {
    squadraCasa.pareggi += 1
    squadraTrasferta.pareggi += 1
    squadraCasa.punti += 1
    squadraTrasferta.punti += 1
  }

  for (const calciatore of dati.calciatori) {
    if (
      calciatore.squadraId === squadraCasa.id ||
      calciatore.squadraId === squadraTrasferta.id
    ) {
      calciatore.presenze = (calciatore.presenze ?? 0) + 1
    }
  }

  partita.golCasa = golCasa
  partita.golTrasferta = golTrasferta
  partita.giocata = true
  partita.marcatori = [...marcatori]
    .map(([nome, goal]) => `${nome}${goal > 1 ? ` (${goal})` : ''}`)
    .join(', ')
  return partita
}

export async function getCalciatori() {
  return calciatoriConSquadra(leggiDati())
}

export async function createCalciatore(calciatore) {
  const dati = leggiDati()
  const id = Math.max(0, ...dati.calciatori.map((item) => item.id)) + 1
  dati.calciatori.push({ ...calciatore, id })
  salvaDati(dati)
  return calciatoriConSquadra(dati).find((item) => item.id === id)
}

export async function updateCalciatore(id, calciatore) {
  const dati = leggiDati()
  const index = dati.calciatori.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('Calciatore non trovato.')
  dati.calciatori[index] = { ...calciatore, id }
  salvaDati(dati)
  return calciatoriConSquadra(dati).find((item) => item.id === id)
}

export async function deleteCalciatore(id) {
  const dati = leggiDati()
  const calciatori = dati.calciatori.filter((item) => item.id !== id)
  if (calciatori.length === dati.calciatori.length) {
    throw new Error('Calciatore non trovato.')
  }
  dati.calciatori = calciatori
  salvaDati(dati)
}

export async function getSquadre() {
  const dati = leggiDati()
  const squadre = dati.squadre.map((squadra) => ({
    ...squadra,
    numeroCalciatori: dati.calciatori.filter(
      (calciatore) => calciatore.squadraId === squadra.id,
    ).length,
  }))
  return squadre.sort((a, b) => a.posizione - b.posizione)
}

export async function getPartite() {
  return leggiDati().partite
}

export async function simulaGiornata() {
  const dati = leggiDati()
  const prossima = dati.partite
    .filter((partita) => !partita.giocata)
    .reduce((min, partita) => Math.min(min, partita.giornata), Infinity)
  if (!Number.isFinite(prossima)) throw new Error('Il campionato è già terminato.')

  const risultati = dati.partite
    .filter((partita) => partita.giornata === prossima)
    .map((partita) => aggiornaRisultato(dati, partita))
  aggiornaClassifica(dati.squadre)
  salvaDati(dati)
  return risultati
}
