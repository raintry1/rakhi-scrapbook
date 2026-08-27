import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CONFIG_PASSCODE = "TANISHA";

export default function PasscodeEntry({ onUnlock }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const containerRef = useRef(null);

  const handleSubmit = useCallback(() => {
    if (input.toUpperCase().trim() === CONFIG_PASSCODE) {
      onUnlock();
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
      setTimeout(() => setError(false), 2000);
    }
  }, [input, onUnlock]);

  const handleKey = useCallback((val) => {
    setInput((prev) => {
      if (prev.length < 20) return prev + val;
      return prev;
    });
    setError(false);
  }, []);

  const handleBackspace = useCallback(() => {
    setInput((prev) => prev.slice(0, -1));
    setError(false);
  }, []);

  // Physical keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit();
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
        return;
      }
      if (e.key === "Escape") {
        setInput("");
        setError(false);
        return;
      }
      // Only allow A-Z letters
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleKey(e.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSubmit, handleKey, handleBackspace]);

  const keys = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"],
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-dvh flex items-center justify-center p-3 sm:p-4 stripe-bg relative overflow-hidden"
      tabIndex={-1}
    >
      {/* Floating decorations */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-xl pointer-events-none no-select"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [0, -30],
            x: [0, Math.sin(i) * 20],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          style={{
            left: `${5 + ((i * 4.5) % 90)}%`,
            top: `${10 + ((i * 7) % 80)}%`,
          }}
        >
          {["✨", "🎀", "💖", "⭐", "🌟", "💫"][i % 6]}
        </motion.div>
      ))}

      <motion.div
        className={`glass-card p-6 sm:p-8 md:p-10 w-full max-w-md text-center relative ${
          shaking ? "" : ""
        }`}
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: 0,
          x: shaking ? [0, -12, 12, -8, 8, 0] : 0,
        }}
        transition={
          shaking
            ? { duration: 0.5, ease: "easeInOut" }
            : { type: "spring", damping: 15, stiffness: 100 }
        }
      >
        {/* Decorative tape */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-pink-300/40 rounded rotate-[-2deg]" />

        <motion.div
          className="text-5xl mb-4"
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          🎀
        </motion.div>

        <h1 className="font-pacifico text-2xl md:text-3xl text-pink-500 mb-2">
          Secret Scrapbook
        </h1>
        <p className="text-pink-400/80 text-sm mb-4 font-poppins">
          Enter the magic word to unlock your surprise!
        </p>

        {/* Passcode display */}
        <div
          className={`flex items-center justify-center gap-1.5 mb-3 p-3 rounded-xl border-2 transition-all duration-300 ${
            error
              ? "border-red-400 bg-red-50/50"
              : "border-pink-300/50 bg-white/40"
          }`}
        >
          {input.split("").map((char, i) => (
            <motion.span
              key={`${i}-${char}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-7 h-9 sm:w-8 sm:h-10 flex items-center justify-center text-lg font-bold text-pink-500 bg-pink-100/60 rounded-lg"
            >
              {char}
            </motion.span>
          ))}
          {input.length < 20 && (
            <span className="w-7 h-9 sm:w-8 sm:h-10 flex items-center justify-center text-pink-300">
              |
            </span>
          )}
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-xs mb-3"
            >
              Hmm, that's not right. Try again! 💕
            </motion.p>
          )}
        </AnimatePresence>

        {/* On-screen keyboard */}
        <div className="space-y-1.5 mb-4">
          {keys.map((row, ri) => (
            <div key={ri} className="flex justify-center gap-1 sm:gap-1.5">
              {row.map((key) => (
                <motion.button
                  key={key}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(253, 164, 175, 0.4)",
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleKey(key)}
                  className="w-8 h-9 sm:w-9 sm:h-10 md:w-10 md:h-11 rounded-lg bg-white/60 border border-pink-200/60 text-pink-600 font-semibold text-xs sm:text-sm hover:bg-pink-100/60 transition-colors cursor-pointer"
                >
                  {key}
                </motion.button>
              ))}
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBackspace}
            className="px-5 py-2.5 rounded-xl bg-pink-200/40 text-pink-500 font-medium text-sm hover:bg-pink-200/60 transition-colors cursor-pointer"
          >
            ⌫ Delete
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-400 to-pink-500 text-white font-semibold text-sm shadow-lg shadow-pink-300/30 hover:shadow-pink-400/40 transition-shadow cursor-pointer"
          >
            Unlock ✨
          </motion.button>
        </div>

        {/* Keyboard hint */}
        <p className="text-[10px] text-pink-300/60 mt-3 font-poppins hidden sm:block">
          You can also type on your keyboard & press Enter
        </p>

        <button
          onClick={() => setShowHint(!showHint)}
          className="mt-2 text-xs text-pink-400/60 hover:text-pink-400 transition-colors cursor-pointer"
        >
          {showHint ? "It's her name! 🤫" : "Need a hint?"}
        </button>
      </motion.div>
    </div>
  );
}
