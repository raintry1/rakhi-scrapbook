import { motion } from "framer-motion";
import CONFIG from "../config";
import { SafeImg, FALLBACK_SOLO } from "../utils/SafeImg";

export default function AwardCertificate({ onNext }) {
  return (
    <section className="min-h-dvh flex items-center justify-center p-4 sm:p-6 md:p-8 pb-24 pt-8 stripe-bg relative overflow-hidden">
      {/* Confetti particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full pointer-events-none no-select"
          style={{
            backgroundColor: ["#fda4af", "#fecdd3", "#e8d5f5", "#d4edda", "#ffecd2", "#fff9e6"][i % 6],
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, 1200],
            rotate: [0, 720],
            opacity: [1, 0.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotateY: -30 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: "spring", damping: 12, stiffness: 80 }}
        className="glass-card p-6 sm:p-8 md:p-10 lg:p-12 w-full max-w-2xl relative"
      >
        {/* Gold seal */}
        <motion.div
          className="absolute -top-5 -right-5 sm:-top-6 sm:-right-6 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-300/40 border-4 border-white/60"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <span className="text-2xl sm:text-3xl md:text-4xl">🏆</span>
        </motion.div>

        {/* Ribbon top */}
        <div className="flex justify-center mb-3 sm:mb-4">
          <div className="flex items-center gap-2">
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-pink-300" />
            <span className="text-base sm:text-lg">🎀</span>
            <span className="text-base sm:text-lg">✨</span>
            <span className="text-base sm:text-lg">🎀</span>
            <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-pink-300" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h2 className="font-pacifico text-2xl sm:text-3xl md:text-4xl text-pink-500 mb-2">
            {CONFIG.texts.awardTitle}
          </h2>

          <div className="w-32 sm:w-48 h-0.5 bg-gradient-to-r from-transparent via-pink-300 to-transparent mx-auto my-3 sm:my-4" />

          <p className="text-xs sm:text-sm text-pink-400/70 uppercase tracking-widest mb-2 font-poppins">
            Presented to
          </p>

          <motion.h3
            className="font-dancing text-4xl sm:text-5xl md:text-6xl text-pink-500 mb-3 sm:mb-4"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {CONFIG.texts.awardRecipient}
          </motion.h3>

          {/* Photo frame - solo5 (best) - portrait */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="relative">
              <div className="w-32 h-40 sm:w-36 sm:h-44 md:w-44 md:h-52 rounded-2xl overflow-hidden border-4 border-white/60 shadow-xl shadow-pink-200/30">
                <SafeImg
                  src={CONFIG.images.sisterPhoto}
                  alt={CONFIG.sisterName}
                  fallback={FALLBACK_SOLO}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-pink-100 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                <span className="text-sm sm:text-lg">👑</span>
              </div>
            </div>
          </div>

          <p className="font-caveat text-lg sm:text-xl md:text-2xl text-pink-400/90 italic max-w-md mx-auto leading-relaxed">
            "{CONFIG.texts.awardQuote}"
          </p>
        </motion.div>

        {/* Award stickers */}
        <div className="flex justify-center gap-3 sm:gap-4 mt-4 sm:mt-6 flex-wrap">
          {["🌟", "💖", "👑", "✨", "🎉"].map((sticker, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/40 border border-pink-200/40 flex items-center justify-center text-lg sm:text-xl"
            >
              {sticker}
            </motion.div>
          ))}
        </div>

        {/* Next button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-6 sm:mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold rounded-full shadow-lg shadow-pink-300/30 cursor-pointer text-sm sm:text-base"
          >
            Read My Letter ✉️
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
