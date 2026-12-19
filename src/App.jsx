import Dashboard from './components/Dashboard.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>⚽ Calcio App</h1>
        <p>Gestione della rosa: calciatori, statistiche e abilità.</p>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  )
}
