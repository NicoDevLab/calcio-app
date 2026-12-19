import { useState } from 'react'
import { useCalcioData } from '../hooks/useCalcioData.js'
import Classifica from './Classifica.jsx'
import Giocatori from './Giocatori.jsx'
import Guida from './Guida.jsx'
import Home from './Home.jsx'
import Menu from './Menu.jsx'
import Partite from './Partite.jsx'
import Squadre from './Squadre.jsx'

/**
 * Guscio del gioco: menu di navigazione a sezioni e contenuto della
 * sezione attiva. I dati arrivano da useCalcioData, le sezioni sono
 * componenti presentazionali che ricevono props e callback.
 */
export default function Dashboard() {
  const {
    squadre,
    calciatori,
    partite,
    loading,
    error,
    load,
    salvaCalciatore,
    eliminaCalciatore,
    giocaGiornata,
  } = useCalcioData()
  const [sezione, setSezione] = useState('home')
  const [squadraId, setSquadraId] = useState('')
  const [giocando, setGiocando] = useState(false)
  const [avviso, setAvviso] = useState(null)
  const [ultimaGiornataGiocata, setUltimaGiornataGiocata] = useState(null)

  function vaiA(nuovaSezione) {
    setSezione(nuovaSezione)
    window.scrollTo({ top: 0 })
  }

  function apriRosa(id) {
    setSquadraId(String(id))
    vaiA('giocatori')
  }

  async function handleGioca() {
    setGiocando(true)
    setAvviso(null)
    try {
      const risultati = await giocaGiornata()
      const giornata = risultati[0]?.giornata
      setUltimaGiornataGiocata(giornata)
      setAvviso(`✅ Giornata ${giornata} giocata! Guarda i risultati e la nuova classifica.`)
      vaiA('partite')
    } catch (err) {
      setAvviso(`⚠️ ${err.message}`)
    } finally {
      setGiocando(false)
    }
  }

  return (
    <div className="shell">
      <Menu sezione={sezione} onCambia={vaiA} />
      <main className="content">
        <p className="local-data-note">
          I progressi vengono salvati in questo browser e non si sincronizzano con altri dispositivi.
        </p>
        {avviso && (
          <div className="alert alert-ok" role="status">
            <p>{avviso}</p>
            <button type="button" onClick={() => setAvviso(null)}>Chiudi</button>
          </div>
        )}

        {loading && <p className="state">⚽ Caricamento del campionato…</p>}

        {!loading && error && (
          <div className="alert alert-error">
            <p>{error}</p>
            <button type="button" onClick={load}>Riprova</button>
          </div>
        )}

        {!loading && !error && sezione === 'home' && (
          <Home
            squadre={squadre}
            calciatori={calciatori}
            partite={partite}
            onGioca={handleGioca}
            onVai={vaiA}
            giocando={giocando}
          />
        )}
        {!loading && !error && sezione === 'classifica' && (
          <section>
            <div className="section-head">
              <div>
                <h2>🏆 Classifica</h2>
                <p>Aggiornata in tempo reale dai risultati. Tocca una squadra per la sua rosa.</p>
              </div>
            </div>
            <Classifica squadre={squadre} onSelectSquadra={apriRosa} />
          </section>
        )}
        {!loading && !error && sezione === 'partite' && (
          <Partite
            partite={partite}
            squadre={squadre}
            onGioca={handleGioca}
            giocando={giocando}
            giornataIniziale={ultimaGiornataGiocata}
          />
        )}
        {!loading && !error && sezione === 'squadre' && (
          <Squadre squadre={squadre} calciatori={calciatori} onSelectSquadra={apriRosa} />
        )}
        {!loading && !error && sezione === 'giocatori' && (
          <Giocatori
            squadre={squadre}
            calciatori={calciatori}
            squadraId={squadraId}
            onSquadraChange={setSquadraId}
            onSalva={salvaCalciatore}
            onElimina={eliminaCalciatore}
          />
        )}
        {sezione === 'guida' && <Guida onVai={vaiA} />}
      </main>
    </div>
  )
}
