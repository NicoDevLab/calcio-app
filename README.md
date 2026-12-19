# calcio-app

Frontend dell'app calcio: React + Vite. Mostra la rosa dei calciatori e
permette di cercare, aggiungere, modificare ed eliminare calciatori usando
le API del backend [calcio-app-be](https://github.com/NicoDevLab/calcio-app-be).

## Avvio

Prima avvia il backend (porta 8080), poi:

```bash
npm install
npm run dev
```

Apri http://localhost:5173. In sviluppo le chiamate a `/api/...` vengono
inoltrate dal proxy di Vite a `http://localhost:8080`, quindi non serve
configurare CORS.

Se il backend gira altrove, imposta `VITE_API_URL` (vedi `.env.example`).

## Comandi

```bash
npm run dev     # sviluppo
npm run build   # build di produzione in dist/
npm run lint    # controllo del codice con ESLint
```

## Struttura

- `src/api/calciatori.js` — chiamate HTTP al backend
- `src/components/Dashboard.jsx` — lista, ricerca, filtri e riepilogo rosa
- `src/components/CalciatoreCard.jsx` — scheda del singolo calciatore
- `src/components/CalciatoreForm.jsx` — form di creazione/modifica

## Il gioco

Menu a sezioni come un videogioco manageriale: **Home** (stato della stagione
e pulsante "Gioca giornata"), **Classifica** (calcolata dai risultati),
**Partite** (calendario andata/ritorno, 14 giornate, simulazione con
marcatori), **Squadre** (rose e valori), **Giocatori** (ricerca, filtri,
creazione/modifica) e **Come si gioca** (guida). Su cellulare il menu diventa
una barra in basso, su computer una sidebar.

Struttura: `src/hooks/useCalcioData.js` gestisce dati e azioni,
`src/lib/format.js` le funzioni pure (con test `npm test`), i componenti in
`src/components/` sono presentazionali e ricevono props e callback.
