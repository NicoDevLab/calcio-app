# Calcio App

Gioco manageriale di calcio realizzato con React e Vite. Include classifica,
calendario di 14 giornate, simulazione delle partite, squadre e gestione dei
giocatori.

## Avvio in locale

```bash
npm ci
npm run dev
```

Non serve avviare un backend. Il gioco salva rose, partite e progressi nel
browser tramite `localStorage`: i dati restano su quel browser e non si
sincronizzano con altri dispositivi. Se cancelli i dati del sito, il campionato
riparte dai dati iniziali.

## Pubblicazione gratuita

Il workflow GitHub Actions in `.github/workflows/deploy.yml` pubblica il sito
su GitHub Pages a ogni push sul branch `main`. Abilita **Settings → Pages →
Build and deployment → Source: GitHub Actions** nel repository. Dopo il primo
deploy, il sito sarà disponibile a:

`https://nicodevlab.github.io/calcio-app/`

## Comandi

```bash
npm run dev
npm run lint
npm test
npm run build
```

## Struttura

- `src/api/calciatori.js` — dati iniziali, salvataggio locale e simulazione partite
- `src/hooks/useCalcioData.js` — caricamento e azioni del gioco
- `src/lib/format.js` — funzioni di formattazione e calcolo, con test
- `src/components/` — schermate e componenti dell’interfaccia
