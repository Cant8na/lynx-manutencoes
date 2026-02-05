import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Manutenções Lynx Mk.95A</h1>
      </header>

      <main className="app-main">
        <input
          type="text"
          placeholder="Pesquisar manutenção (ex: M101, E04)"
          className="search-input"
        />

        <div className="empty-state">
          <p>Nenhuma manutenção pesquisada.</p>
        </div>
      </main>
    </div>
  )
}

export default App
