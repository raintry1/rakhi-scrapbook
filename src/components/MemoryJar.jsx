import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CONFIG from "../config";

const jarMemories = CONFIG.texts.jarItems;
const jarEmojis = ["🌸", "🦋", "🌺", "🌈", "💫", "🌙"];
const jarColors = ["#fda4af", "#e8d5f5", "#fb7185", "#f0abfc", "#f9a8d4", "#c4b5fd"];

export default function MemoryJar({ onNext }) {
  const [popped, setPopped] = useState([]);
  const [activeMemory, setActiveMemory] = useState(null);

  const handlePop = (i) => {
    if (popped.includes(i)) {
      setPopped(popped.filter((x) => x !== i));
      setActiveMemory(null);
    } else {
      setPopped([...popped, i]);
      setActiveMemory(i);
    }
  };

  return (
    <section className="min-h-dvh w-full flex flex-col items-center p-4 sm:p-6 md:p-8 pb-24 pt-6 sm:pt-8 stripe-bg relative overflow-hidden">
      <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-4 sm:mb-6"
        >
          <h2 className="font-pacifico text-2xl sm:text-3xl md:text-5xl text-pink-500 mb-2">
            Memory Jar 🫙
          </h2>
          <p className="text-pink-400/70 font-poppins text-xs sm:text-sm md:text-base">
            Tap the memories floating inside the jar!
          </p>
        </motion.div>

        {/* ========= THE JAR ========= */}
        <div className="relative w-full max-w-md mx-auto mb-6 sm:mb-8">
          {/* Jar lid */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="relative mx-auto w-[70%] h-6 sm:h-8 bg-gradient-to-b from-amber-600 to-amber-700 rounded-t-xl z-10 shadow-md"
          >
            <div className="absolute inset-x-0 -bottom-1 h-2 sm:h-3 bg-gradient-to-b from-amber-700 to-amber-800 rounded-b-sm" />
          </motion.div>

          {/* Jar body */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="relative mx-auto w-[70%] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden border-2 border-white/30"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,240,245,0.7) 0%, rgba(255,228,239,0.6) 50%, rgba(253,230,240,0.8) 100%)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              aspectRatio: "3/4",
              boxShadow:
                "0 8px 32px rgba(244,63,94,0.1), inset 0 -10px 30px rgba(255,255,255,0.3), inset 0 10px 30px rgba(255,255,255,0.2)",
            }}
          >
            {/* Glass reflection */}
            <div
              className="absolute top-0 left-2 w-[15%] h-[60%] rounded-full opacity-30"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.8) 0%, transparent 100%)",
              }}
            />

            {/* Floating memories inside jar */}
            <div className="absolute inset-0 p-4 sm:p-6 flex flex-wrap content-center justify-center gap-2 sm:gap-3">
              {jarMemories.map((mem, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.6 + i * 0.15,
                    type: "spring",
                    damping: 12,
                  }}
                  whileHover={{ scale: 1.15, zIndex: 20 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePop(i)}
                  className="relative cursor-pointer flex flex-col items-center gap-1 group"
                >
                  <motion.span
                    className="text-2xl sm:text-3xl md:text-4xl block"
                    animate={{
                      y: [0, -4, 0, -2, 0],
                      rotate: [0, i % 2 === 0 ? 3 : -3, 0],
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {jarEmojis[i]}
                  </motion.span>
                  <span
                    className="text-[9px] sm:text-[10px] font-poppins leading-tight px-1 rounded-full max-w-[80px] text-center"
                    style={{
                      color: jarColors[i],
                      background: "rgba(255,255,255,0.5)",
                    }}
                  >
                    {mem.split(" ").slice(0, 3).join(" ")}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ========= POPPED MEMORY DETAIL ========= */}
        <AnimatePresence mode="wait">
          {activeMemory !== null && (
            <motion.div
              key={activeMemory}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: "spring", damping: 15 }}
              className="glass-card p-5 sm:p-6 md:p-8 w-full max-w-sm text-center mb-4"
            >
              <motion.span
                className="text-4xl sm:text-5xl block mb-3"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {jarEmojis[activeMemory]}
              </motion.span>
              <p className="font-caveat text-xl sm:text-2xl md:text-3xl text-pink-500 leading-snug">
                {jarMemories[activeMemory]}
              </p>
              <div className="mt-3 flex items-center justify-center gap-2">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-pink-300" />
                <span className="text-xs text-pink-300">💖</span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-pink-300" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========= SCRAPBOOK MEMORIES GRID ========= */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="w-full"
        >
          <h3 className="font-pacifico text-lg sm:text-xl md:text-2xl text-pink-500 text-center mb-3 sm:mb-4">
            Our Scrapbook Moments 📷
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 justify-items-center">
            {CONFIG.images.memoryGrid.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7 + i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className="polaroid w-full"
                style={{
                  "--rotate": `${(i % 2 === 0 ? -2 : 2) + (i * 1.5 - 3)}deg`,
                }}
              >
                <img
                  src={img}
                  alt={`Memory ${i + 1}`}
                  className="w-full h-24 sm:h-28 md:h-36 object-cover rounded"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Next button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center mt-6 sm:mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold rounded-full shadow-lg shadow-pink-300/30 cursor-pointer text-sm sm:text-base"
          >
            Final Message 💌
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
