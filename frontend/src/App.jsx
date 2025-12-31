import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Home from './pages/Home'
import Search from './pages/Search'
import TermDetail from './pages/TermDetail'

function App() {
  const [aiMode, setAiMode] = useState(true)

  return (
    <Router>
      <div className="min-h-screen gradient-bg relative">        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="glass rounded-[2rem] shadow-soft overflow-hidden">
            <Header aiMode={aiMode} setAiMode={setAiMode} />
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search aiMode={aiMode} />} />
                <Route path="/term/:id" element={<TermDetail aiMode={aiMode} />} />
              </Routes>
            </AnimatePresence>
          </div>
          
          {/* Footer */}
          <footer className="mt-8 mb-4 text-center">
            <p className="text-neutral-500 text-sm font-serif italic">
              made for bio class, but y'know... it works
            </p>
          </footer>
        </div>
      </div>
    </Router>
  )
}

export default App
