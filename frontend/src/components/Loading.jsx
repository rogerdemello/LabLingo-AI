import { motion } from 'framer-motion'

export default function Loading({ message = "Loading..." }) {
  return (
    <div className="inset-0 bg-white z-[9999] flex items-center justify-center">
      <div className="flex flex-col items-center justify-center px-8">
        
        {/* Animated Spinner */} 
        <div className="relative w-20 h-20 mb-8 mt-8">
          <motion.div
            animate={{ rotate: 360 }} 
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 rounded-full border-4 border-neutral-200 border-t-primary-600"
          />
        </div>

        {/* Message */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold text-neutral-900 mb-2 text-center"
        >
          {message}
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-neutral-600 text-base text-center mb-6"
        >
          Generating your definition with AI
        </motion.p>

        {/* Animated dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="w-2.5 h-2.5 rounded-full bg-primary-600 mb-8"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

