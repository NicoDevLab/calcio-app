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
