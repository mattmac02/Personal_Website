import Navbar from './components/Navbar'
import Home from './pages/Home'

function App() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }} >
        <Navbar />
      <main>
        <Home />
      </main>
    </div>
  )
}

export default App