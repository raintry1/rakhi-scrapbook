import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CONFIG from "../config";

export default function VinylLetter({ onNext }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLetterRevealed(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-dvh flex items-center justify-center p-4 sm:p-6 md:p-8 pb-24 pt-8 stripe-bg relative overflow-hidden">
      {/* Floating notes when playing */}
      <AnimatePresence>
        {isPlaying &&
          [...Array(8)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-xl sm:text-2xl pointer-events-none no-select"
              initial={{ opacity: 0, y: 0, x: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: -80,
                x: Math.sin(i) * 60,
                rotate: Math.random() > 0.5 ? 20 : -20,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              style={{
                left: `${30 + i * 5}%`,
                top: "20%",
              }}
            >
              {["🎵", "🎶", "♪", "♫"][i % 4]}
            </motion.span>
          ))}
      </AnimatePresence>

      <div className="max-w-4xl w-full mx-auto">
        {/* Song lyric banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-4 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/40 backdrop-blur-md border border-pink-200/40 shadow-sm">
            <span className="text-sm sm:text-base">🎵</span>
            <p className="font-dancing text-sm sm:text-base md:text-lg text-pink-500 italic">
              {CONFIG.texts.songLyricFull}
            </p>
          </div>
          <a
            href={`https://music.youtube.com/watch?v=${CONFIG.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-1 text-[10px] sm:text-xs text-pink-300/70 hover:text-pink-400 font-poppins cursor-pointer"
          >
            ♪ Tere Saath Hoon Main — Raksha Bandhan · Tap 🔇 top-right to play
          </a>
        </motion.div>

        {/* Mobile: stacked vertically, Desktop: side by side */}
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8 items-center">
          {/* Vinyl Record */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center w-full"
          >
            <motion.div
              className="vinyl-record cursor-pointer relative mx-auto"
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isPlaying
                  ? { duration: 3, repeat: Infinity, ease: "linear" }
                  : { duration: 0.5 }
              }
              onClick={() => setIsPlaying(!isPlaying)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="vinyl-grooves" />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="mt-4 sm:mt-6 px-5 sm:px-6 py-2 sm:py-2.5 bg-white/50 backdrop-blur-sm border border-pink-200/50 rounded-full text-pink-500 font-medium text-xs sm:text-sm hover:bg-pink-100/50 transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>{isPlaying ? "⏸️" : "▶️"}</span>
              <span>{isPlaying ? "Pause Vibes" : "Play Some Vibes"}</span>
            </motion.button>

            <p className="text-[10px] sm:text-xs text-pink-400/50 mt-2 font-poppins">
              Tap the record or button for music
            </p>
          </motion.div>

          {/* Letter */}
          <AnimatePresence>
            {letterRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 30, rotateY: 90 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.8, type: "spring", damping: 12 }}
                className="glass-card p-5 sm:p-6 md:p-8 relative w-full"
              >
                {/* Tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-4 sm:h-5 bg-pink-300/40 rounded rotate-[-3deg]" />

                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <span className="text-lg sm:text-xl">✉️</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-pink-200 to-transparent" />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="font-dancing text-xl sm:text-2xl text-pink-500 mb-3 sm:mb-4">
                    Dear Tanisha,
                  </p>

                  <div className="font-caveat text-base sm:text-lg md:text-xl text-pink-400/90 leading-relaxed space-y-2 sm:space-y-3">
                    {CONFIG.texts.vinylLetter
                      .replace("Dear Tanisha, ", "")
                      .split(". ")
                      .filter(Boolean)
                      .map((sentence, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + i * 0.3 }}
                        >
                          {sentence.trim()}
                          {!sentence.endsWith(".") ? "." : ""}
                        </motion.p>
                      ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="mt-4 sm:mt-6 text-right"
                  >
                    <p className="font-dancing text-lg sm:text-xl text-pink-500">
                      With love,
                    </p>
                    <p className="font-pacifico text-base sm:text-lg text-pink-400">
                      {CONFIG.yourName}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Decorative hearts - inside the card, not overlapping */}
                <div className="absolute bottom-2 right-3 text-lg sm:text-xl opacity-60">💖</div>
                <div className="absolute top-8 left-3 text-xs sm:text-sm rotate-[-20deg] opacity-60">💕</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Next button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="text-center mt-8 sm:mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold rounded-full shadow-lg shadow-pink-300/30 cursor-pointer text-sm sm:text-base"
          >
            See Our Memories 📸
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
