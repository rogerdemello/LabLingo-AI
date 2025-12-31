import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import TermCard from '../components/TermCard'
import Loading from '../components/Loading'
import SearchBar from '../components/SearchBar'

export default function Search({ aiMode }) {
  const [searchParams] = useSearchParams()
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [aiGenerated, setAiGenerated] = useState(false)
  const query = searchParams.get('q')

  useEffect(() => {
    if (query) {
      handleSearch()
    }
  }, [query, aiMode])

  const handleSearch = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`/api/search?q=${query}`)
      setResults(response.data.results)
      setAiGenerated(response.data.ai_generated || false)
    } catch (error) {
      console.error('Search failed:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading message={`Searching for "${query}"`} />
  }

  return (
    <div className="px-8 py-10">
      <div className="mb-8">
        <SearchBar />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-between items-center mb-6"
      >
        <h2 className="text-2xl font-semibold text-neutral-900">
          {results.length > 0 ? `Found ${results.length} result${results.length === 1 ? '' : 's'}` : 'No results'}
        </h2>
        {aiGenerated && (
          <span className="px-3 py-1 bg-accent-100 text-accent-700 text-xs font-semibold rounded-full">
            ✨ AI Generated
          </span>
        )}
      </motion.div>

      {results.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-neutral-500 text-lg mb-4">Nothing found for "{query}"</p>
          {!aiMode && (
            <p className="text-neutral-400 text-sm">
              Try enabling <strong>AI Mode</strong> in the header to search any scientific term!
            </p>
          )}
          {aiMode && (
            <p className="text-neutral-400 text-sm">Try a different term or check the spelling</p>
          )}
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4 max-w-5xl">
          {results.map((term, i) => (
            <motion.div
              key={term.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <TermCard term={term} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
