import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Header({ aiMode, setAiMode }) {
  const navigate = useNavigate()

  return (
    <header className="relative px-8 py-6 border-b border-neutral-200/50">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <motion.div 
          className="cursor-pointer group flex items-baseline gap-3"
          onClick={() => navigate('/')}
          whileHover={{ x: 2 }}
        >
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            LabLingo
          </h1>
          <span className="font-serif text-neutral-500 italic text-sm hidden sm:inline">
            science, simplified
          </span>
        </motion.div>
      </div>
    </header>
  )
}
