import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for any term... (photosynthesis, entropy, DNA)"
          className="w-full px-5 py-4 text-base rounded-xl border-2 border-neutral-200 bg-white focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100/50 transition-all placeholder:text-neutral-400"
        />
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors will-change-transform"
        >
          Search
        </motion.button>
      </div>
    </form>
  )
}
