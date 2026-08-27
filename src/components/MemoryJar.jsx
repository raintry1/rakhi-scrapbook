import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CONFIG from "../config";

// Helper to handle image load errors - fallback to placeholder
function SafeImg({ src, alt, className, fallback }) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const displaySrc = error
    ? fallback || "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&h=300&fit=crop"
    : src;
  return (
    <img
      src={displaySrc}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      onLoad={() => setLoaded(true)}
      style={{ opacity: loaded || error ? 1 : 0 }}
    />
  );
}

const jarMemories = CONFIG.texts.jarItems;
const jarEmojis = ["🌸", "🦋", "🌺", "🌈", "💫", "🌙"];

export default function MemoryJar({ onNext }) {
  const [activeMemory, setActiveMemory] = useState(null);
  const [lidOpen, setLidOpen] = useState(false);

  return (
    <section className="min-h-dvh w-full flex flex-col items-center p-4 sm:p-6 md:p-8 pb-24 pt-6 sm:pt-8 stripe-bg relative overflow-hidden">
      <div className="w-full max-w-5xl mx-auto flex-1 flex flex-col items-center">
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
            Tap the lid to open · Tap memories floating inside!
          </p>
        </motion.div>

        {/* ========= THE GLASS JAR WITH DHAKAN ========= */}
        <div className="relative w-full max-w-sm sm:max-w-md mx-auto mb-4 sm:mb-6">
          {/* --- DHAKAN / LID --- */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            onClick={() => setLidOpen(!lidOpen)}
            className="relative mx-auto cursor-pointer z-20"
            style={{ width: "72%" }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Lid top - wooden/metal cap */}
            <motion.div
              animate={{ y: lidOpen ? -18 : 0, rotate: lidOpen ? 8 : 0 }}
              transition={{ type: "spring", damping: 12 }}
              className="relative"
            >
              <div
                className="h-7 sm:h-9 rounded-t-lg sm:rounded-t-xl mx-auto relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(180deg, #d4a373 0%, #a67c52 40%, #8b5e3c 100%)",
                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.3)",
                }}
              >
                {/* Wood grain lines */}
                <div className="absolute inset-0 flex flex-col justify-around py-1 opacity-20">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-px bg-amber-900" />
                  ))}
                </div>
                {/* Top highlight */}
                <div className="absolute top-0 inset-x-0 h-[40%] bg-gradient-to-b from-white/30 to-transparent rounded-t-lg sm:rounded-t-xl" />
              </div>
              {/* Lid rim / thread */}
              <div
                className="h-2 sm:h-3 -mt-1 rounded-sm mx-1"
                style={{
                  background:
                    "linear-gradient(180deg, #8b5e3c 0%, #6b4226 100%)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                }}
              />
            </motion.div>
            {/* Tap hint */}
            <p className="text-center text-[9px] sm:text-[10px] text-pink-300/60 font-poppins mt-1">
              {lidOpen ? "tap to close" : "tap lid to open ✨"}
            </p>
          </motion.div>

          {/* --- GLASS BODY --- */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="relative mx-auto overflow-hidden"
            style={{
              width: "72%",
              aspectRatio: "3/4.2",
              borderRadius: "0 0 2.5rem 2.5rem",
              marginTop: lidOpen ? "4px" : "-2px",
              background:
                "linear-gradient(180deg, rgba(255,245,248,0.55) 0%, rgba(255,235,240,0.5) 30%, rgba(252,228,236,0.6) 70%, rgba(255,240,245,0.7) 100%)",
              border: "2px solid rgba(255,255,255,0.5)",
              borderTop: "none",
              boxShadow:
                "0 8px 32px rgba(244,63,94,0.12), inset 0 -20px 40px rgba(255,255,255,0.25), inset 0 20px 40px rgba(255,255,255,0.15), 0 0 0 1px rgba(255,255,255,0.3)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          >
            {/* Left glass reflection */}
            <div
              className="absolute top-[5%] left-[6%] w-[14%] h-[55%] rounded-full pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.2) 60%, transparent 100%)",
                filter: "blur(1px)",
              }}
            />
            {/* Right subtle reflection */}
            <div
              className="absolute top-[10%] right-[8%] w-[8%] h-[40%] rounded-full pointer-events-none opacity-40"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, transparent 100%)",
              }}
            />
            {/* Bottom glass thickness */}
            <div
              className="absolute bottom-0 inset-x-0 h-[8%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(0deg, rgba(255,255,255,0.4) 0%, transparent 100%)",
                borderRadius: "0 0 2.5rem 2.5rem",
              }}
            />

            {/* Open lid glow */}
            {lidOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute -top-1 inset-x-[20%] h-4 bg-amber-200/30 blur-md rounded-full pointer-events-none"
              />
            )}

            {/* === MEMORIES FLOATING INSIDE JAR === */}
            <div className="absolute inset-0 p-3 sm:p-4 pt-6 sm:pt-8 flex flex-wrap content-start justify-center gap-1.5 sm:gap-2 gap-y-2">
              {jarMemories.map((mem, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0, y: 30 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.6 + i * 0.12,
                    type: "spring",
                    damping: 12,
                  }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setActiveMemory(activeMemory === i ? null : i)}
                  className="cursor-pointer group"
                  style={{
                    transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                  }}
                >
                  {/* Folded paper slip */}
                  <motion.div
                    animate={{
                      y: [0, -3, 0],
                      rotate: [0, i % 2 === 0 ? 1 : -1, 0],
                    }}
                    transition={{
                      duration: 2.5 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3,
                    }}
                    className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-md sm:rounded-lg text-center shadow-sm border border-white/60 max-w-[110px] sm:max-w-[130px] ${
                      activeMemory === i
                        ? "bg-pink-400 text-white border-pink-300"
                        : "bg-white/85 text-pink-500"
                    }`}
                    style={{
                      boxShadow:
                        activeMemory === i
                          ? "0 4px 12px rgba(244,63,94,0.3)"
                          : "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                  >
                    <span className="text-sm sm:text-base block leading-none">
                      {jarEmojis[i]}
                    </span>
                    <span className="text-[8px] sm:text-[10px] font-poppins font-medium leading-tight block mt-0.5 line-clamp-2">
                      {mem.split(" ").slice(0, 4).join(" ")}
                    </span>
                  </motion.div>
                </motion.button>
              ))}

              {/* Small photo cutouts floating in jar */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, type: "spring" }}
                className="w-[52px] h-[68px] sm:w-[60px] sm:h-[78px] rounded-lg overflow-hidden border-2 border-white/70 shadow-md rotate-[-3deg]"
              >
                <SafeImg
                  src="/photos/solo5.jpg"
                  alt="Tanisha"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, type: "spring" }}
                className="w-[48px] h-[62px] sm:w-[56px] sm:h-[72px] rounded-lg overflow-hidden border-2 border-white/70 shadow-md rotate-[4deg]"
              >
                <SafeImg
                  src="/photos/with1.jpg"
                  alt="Together"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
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
              className="glass-card p-5 sm:p-6 w-full max-w-sm text-center mb-4 relative"
            >
              <button
                onClick={() => setActiveMemory(null)}
                className="absolute top-2 right-3 text-pink-300 hover:text-pink-500 text-lg cursor-pointer"
              >
                ×
              </button>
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

        {/* ========= ALL PHOTOS GRID ========= */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="w-full"
        >
          <h3 className="font-pacifico text-lg sm:text-xl md:text-2xl text-pink-500 text-center mb-1">
            Our Scrapbook 📷
          </h3>
          <p className="text-center text-[10px] sm:text-xs text-pink-300/70 font-poppins mb-3 sm:mb-4">
            Solo shots of my beautiful sister + our together moments
          </p>

          {/* Solo photos - the sister */}
          <p className="text-xs font-poppins font-semibold text-pink-400 tracking-widest uppercase text-center mb-2">
            ✨ Tanisha ✨
          </p>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6">
            {CONFIG.images.soloPhotos.map((src, i) => (
              <motion.div
                key={`solo-${i}`}
                initial={{ opacity: 0, scale: 0.8, rotate: i % 2 === 0 ? -2 : 2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8 + i * 0.08 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className="polaroid !p-2 !pb-6 sm:!p-3 sm:!pb-8"
                style={{
                  "--rotate": `${i % 2 === 0 ? -2 : 2}deg`,
                }}
              >
                <div className="w-full h-36 sm:h-44 md:h-52 bg-white rounded overflow-hidden flex items-center justify-center">
                  <SafeImg
                    src={src}
                    alt={`Tanisha ${i + 1}`}
                    className="w-full h-full object-contain bg-white"
                  />
                </div>
                {i === 4 && (
                  <p className="font-caveat text-xs text-pink-400 text-center mt-1">
                    ⭐ fav!
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          {/* With photos - together */}
          <p className="text-xs font-poppins font-semibold text-pink-400 tracking-widest uppercase text-center mb-2">
            💕 Together 💕
          </p>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-2">
            {CONFIG.images.withPhotos.map((src, i) => (
              <motion.div
                key={`with-${i}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.3 + i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className="polaroid !p-2 !pb-6 sm:!p-3 sm:!pb-8"
                style={{
                  "--rotate": `${i % 2 === 0 ? 2 : -1.5}deg`,
                }}
              >
                <div className="w-full h-36 sm:h-44 md:h-52 bg-white rounded overflow-hidden flex items-center justify-center">
                  <SafeImg
                    src={src}
                    alt={`Together ${i + 1}`}
                    className="w-full h-full object-contain bg-white"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Next button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6 }}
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
