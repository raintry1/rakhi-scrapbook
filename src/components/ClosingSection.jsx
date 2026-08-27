import { motion } from "framer-motion";
import CONFIG from "../config";

export default function ClosingSection() {
  return (
    <section className="min-h-dvh flex items-center justify-center p-4 sm:p-6 md:p-8 pb-24 pt-8 stripe-bg relative overflow-hidden">
      {/* Grand finale confetti */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none no-select"
          style={{
            left: `${Math.random() * 100}%`,
            top: -20,
          }}
          animate={{
            y: [0, 1200],
            rotate: [0, 360 + Math.random() * 360],
            opacity: [1, 0.8, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "linear",
          }}
        >
          <span
            className="text-base sm:text-xl"
            style={{
              color: ["#fda4af", "#fecdd3", "#e8d5f5", "#d4edda", "#ffecd2"][i % 5],
            }}
          >
            {["✦", "♥", "★", "●", "◆"][i % 5]}
          </span>
        </motion.div>
      ))}

      <div className="max-w-2xl w-full text-center">
        {/* Gift box */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 10, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-8xl mb-4 sm:mb-6"
        >
          🎁
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="glass-card p-6 sm:p-8 md:p-10 mb-6 sm:mb-8"
        >
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="flex items-center gap-2">
              <div className="h-px w-8 sm:w-10 bg-gradient-to-r from-transparent to-pink-300" />
              <span className="text-base sm:text-lg">✨</span>
              <div className="h-px w-8 sm:w-10 bg-gradient-to-l from-transparent to-pink-300" />
            </div>
          </div>

          <motion.p
            className="font-caveat text-lg sm:text-xl md:text-2xl text-pink-500 leading-relaxed italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            "{CONFIG.texts.closingQuote}"
          </motion.p>
        </motion.div>

        {/* Big heart */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: "spring", damping: 8 }}
          className="mb-6 sm:mb-8"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-block"
          >
            <span className="text-6xl sm:text-7xl md:text-8xl">💖</span>
          </motion.div>
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="mb-4 sm:mb-6"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <span className="font-pacifico text-xl sm:text-2xl md:text-3xl text-pink-500">
              {CONFIG.yourName}
            </span>
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-xl sm:text-2xl"
            >
              💕
            </motion.span>
            <span className="font-pacifico text-xl sm:text-2xl md:text-3xl text-pink-500">
              {CONFIG.sisterName}
            </span>
          </div>
        </motion.div>

        {/* Rakhi symbol */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/30 backdrop-blur-sm border border-pink-200/40">
            <span className="text-base sm:text-lg">🎀</span>
            <span className="font-poppins text-xs sm:text-sm text-pink-400">
              Happy Raksha Bandhan 2026
            </span>
            <span className="text-base sm:text-lg">🎀</span>
          </div>
        </motion.div>

        {/* Closing message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="text-pink-400/60 text-xs sm:text-sm font-poppins"
        >
          {CONFIG.texts.closingMessage}
        </motion.p>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-8 sm:mt-10 flex items-center justify-center gap-2"
        >
          {["💖", "🎀", "✨", "🎀", "💖"].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="text-base sm:text-lg"
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* Restart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="mt-6 sm:mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-5 sm:px-6 py-2 sm:py-2.5 bg-white/40 backdrop-blur-sm border border-pink-200/50 text-pink-500 font-medium text-xs sm:text-sm rounded-full hover:bg-pink-100/40 transition-colors cursor-pointer"
          >
            🔄 Experience Again
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
