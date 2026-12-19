// Tutte le chiamate al backend (calcio-app-be) passano da qui.
// In sviluppo Vite inoltra /api a http://localhost:8080 (vedi vite.config.js).
// In produzione si puo impostare VITE_API_URL, es. https://api.esempio.it/api
const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error(
      'Backend non raggiungibile. Avvia calcio-app-be su http://localhost:8080 e riprova.',
    )
  }

  if (!response.ok) {
    let message =
      response.status === 400
        ? 'Dati non validi: controlla i campi obbligatori e i valori inseriti.'
        : `Errore ${response.status}`
    try {
      const body = await response.json()
      if (body.message) message = body.message
      if (body.errors) {
        message = body.errors.map((e) => e.defaultMessage ?? e.message).join(', ')
      }
    } catch {
      // corpo non JSON: teniamo il messaggio generico
    }
    throw new Error(message)
  }

  return response.status === 204 ? null : response.json()
}

export function getCalciatori() {
  return request('/calciatori')
}

export function createCalciatore(calciatore) {
  return request('/calciatori', {
    method: 'POST',
    body: JSON.stringify(calciatore),
  })
}

export function updateCalciatore(id, calciatore) {
  return request(`/calciatori/${id}`, {
    method: 'PUT',
    body: JSON.stringify(calciatore),
  })
}

export function deleteCalciatore(id) {
  return request(`/calciatori/${id}`, { method: 'DELETE' })
}

// Squadre gia in ordine di classifica dal backend.
export function getSquadre() {
  return request('/squadre')
}

export function getPartite() {
  return request('/partite')
}

export function simulaGiornata() {
  return request('/partite/simula-giornata', { method: 'POST' })
}
