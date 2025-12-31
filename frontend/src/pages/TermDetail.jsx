import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import Loading from '../components/Loading'

export default function TermDetail({ aiMode }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [term, setTerm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [difficulty, setDifficulty] = useState('intermediate')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchTerm()
  }, [id])

  useEffect(() => {
    if (difficulty !== 'intermediate' || aiMode) {
      fetchTerm()
    }
  }, [aiMode, difficulty])

  const fetchTerm = async () => {
    setLoading(true)
    try {
      const url = aiMode 
        ? `/api/term/${id}?ai=true&difficulty=${difficulty}`
        : `/api/term/${id}`
      const response = await axios.get(url)
      setTerm(response.data)
    } catch (error) {
      console.error('Failed to fetch term:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (!term) {
    return (
      <div className="px-8 py-10 max-w-4xl mx-auto text-center">
        <p className="text-neutral-600">Term not found</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 text-primary-600 hover:text-primary-700"
        >
          Go back home
        </button>
      </div>
    )
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <div className="px-8 py-10 max-w-4xl mx-auto">
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ x: -2 }}
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-neutral-600 hover:text-neutral-900 text-sm mb-6 transition-colors"
      >
        ← Back
      </motion.button>

      {/* Search Another Term */}
      <motion.form
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSearch}
        className="mb-6"
      >
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search another term..."
            className="w-full px-4 py-3 text-sm rounded-lg border-2 border-neutral-200 bg-white focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100/50 transition-all placeholder:text-neutral-400"
          />
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-neutral-900 text-white text-xs font-medium rounded-md hover:bg-neutral-800 transition-colors will-change-transform"
          >
            Search
          </motion.button>
        </div>
      </motion.form>

      {/* AI Controls */}
      {aiMode && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="gradient-subtle p-4 rounded-xl border border-primary-200/50 mb-6 flex items-center gap-4 flex-wrap"
        >
          <label className="text-sm font-medium text-neutral-700">Explanation level:</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="px-4 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <button
            onClick={fetchTerm}
            className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
          >
            Regenerate
          </button>
        </motion.div>
      )}

      {/* Term Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 pb-6 border-b border-neutral-200"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full">
            {term.category}
          </span>
          {term.ai_generated && (
            <span className="px-3 py-1 bg-accent-100 text-accent-700 text-xs font-semibold rounded-full">
              ✨ AI Generated
            </span>
          )}
        </div>
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">
          {term.name}
        </h1>
      </motion.div>

      {/* Definition */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.05 }}
        className="mb-8"
      >
        <h3 className="text-lg font-semibold text-neutral-900 mb-3">
          Definition
        </h3>
        <p className="text-neutral-700 leading-relaxed">{term.definition}</p>
      </motion.section>

      {/* Examples */}
      {term.examples && term.examples.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <h3 className="text-lg font-semibold text-neutral-900 mb-3">
            Examples
          </h3>
          <ul className="space-y-2">
            {term.examples.map((example, i) => (
              <li
                key={i}
                className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-700 text-sm"
              >
                {example}
              </li>
            ))}
          </ul>
        </motion.section>
      )}

      {/* Related Terms */}
      {term.related_terms && term.related_terms.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-neutral-900 mb-3">
            Related Terms
          </h3>
          <div className="flex flex-wrap gap-2">
            {term.related_terms.map((relatedId, i) => (
              <button
                key={i}
                onClick={() => navigate(`/term/${relatedId}`)}
                className="px-4 py-2 bg-white border border-neutral-200 text-neutral-700 text-sm font-medium rounded-lg hover:border-neutral-300 hover:shadow-soft transition-all"
              >
                {relatedId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </button>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  )
}
