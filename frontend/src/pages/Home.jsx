import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SearchBar from '../components/SearchBar'

export default function Home() {
  const navigate = useNavigate()

  const quickLinks = [
    { term: 'photosynthesis', label: 'Photosynthesis' },
    { term: 'DNA', label: 'DNA' },
    { term: 'entropy', label: 'Entropy' },
    { term: 'CRISPR', label: 'CRISPR' },
  ]

  return (
    <div className="px-8 py-12">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 max-w-3xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4 text-balance leading-tight">
          Science terms that actually{' '}
          <span className="gradient-text">make sense</span>
        </h2>
        <p className="text-lg text-neutral-600 font-serif italic mb-10">
          No more headaches from overcomplicated definitions
        </p>
        
        <SearchBar />
      </motion.section>

      {/* Quick Links */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-2xl mx-auto"
      >
        <p className="text-center text-sm text-neutral-500 mb-4">Quick starts:</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {quickLinks.map((link, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/search?q=${link.term}`)}
              className="px-5 py-2 bg-white border border-neutral-200 text-neutral-700 text-sm font-medium rounded-lg hover:border-neutral-300 hover:shadow-soft transition-all"
            >
              {link.label}
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-16 grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
      >
        {[
          { title: 'Plain English', desc: 'No jargon, just clear explanations' },
          { title: 'Real Examples', desc: 'Actual things you can picture' },
          { title: 'Quick Search', desc: 'Typos? No problem, we got you' },
        ].map((feature, i) => (
          <div key={i} className="text-center p-6">
            <h3 className="font-semibold text-neutral-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </motion.section>
    </div>
  )
}
