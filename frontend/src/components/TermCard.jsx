import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function TermCard({ term }) {
  const navigate = useNavigate()

  const categoryColors = {
    Biology: 'bg-emerald-100 text-emerald-700',
    Chemistry: 'bg-orange-100 text-orange-700',
    Physics: 'bg-blue-100 text-blue-700',
    Astronomy: 'bg-purple-100 text-purple-700',
    Genetics: 'bg-pink-100 text-pink-700',
    Biochemistry: 'bg-cyan-100 text-cyan-700',
    Ecology: 'bg-lime-100 text-lime-700',
    Neuroscience: 'bg-violet-100 text-violet-700',
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/term/${term.id}`)}
      className="bg-white border border-neutral-200/80 rounded-xl p-5 cursor-pointer card-elegant shadow-soft hover:shadow-medium group"
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[term.category] || 'bg-neutral-100 text-neutral-700'}`}>
          {term.category}
        </span>
        <motion.span 
          className="text-neutral-400 group-hover:text-neutral-700 transition-colors"
          initial={{ x: -4, opacity: 0 }}
          whileHover={{ x: 0, opacity: 1 }}
        >
          →
        </motion.span>
      </div>
      
      <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:gradient-text transition-all">
        {term.name}
      </h3>
      
      <p className="text-neutral-600 text-sm leading-relaxed line-clamp-2">
        {term.simple_explanation}
      </p>
    </motion.article>
  )
}
