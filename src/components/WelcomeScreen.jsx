import { motion } from "framer-motion";
import CONFIG from "../config";

export default function WelcomeScreen({ onNext }) {
  return (
    <section className="min-h-dvh flex items-center justify-center p-4 sm:p-6 md:p-8 pb-24 pt-8 stripe-bg relative overflow-hidden">
      {/* Floating hearts */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none no-select"
          animate={{
            y: [0, -60, -120],
            x: [0, Math.sin(i * 1.5) * 30],
            opacity: [0, 1, 0],
            rotate: [0, Math.random() > 0.5 ? 20 : -20],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          style={{
            left: `${8 + ((i * 8) % 85)}%`,
            bottom: "10%",
          }}
        >
          {["💖", "💕", "💗", "✨", "🎀", "⭐"][i % 6]}
        </motion.div>
      ))}

      <div className="max-w-3xl w-full text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <motion.h1
            className="font-pacifico text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-pink-500 mb-3 md:mb-4 leading-tight"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {CONFIG.texts.welcomeHeading}
          </motion.h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-pink-400/80 font-poppins mb-6 md:mb-8 max-w-xl mx-auto"
        >
          {CONFIG.texts.welcomeSub}
        </motion.p>

        {/* Sister photo - BIG polaroid portrait - full image */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ delay: 0.7, duration: 0.8, type: "spring" }}
          className="inline-block mb-6 md:mb-8"
        >
          <div className="polaroid" style={{ "--rotate": "-3deg" }}>
            <div className="w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 bg-white rounded overflow-hidden flex items-center justify-center">
              <img
                src={CONFIG.images.sisterPhoto}
                alt={CONFIG.sisterName}
                className="w-full h-full object-contain bg-white"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop";
                }}
              />
            </div>
            <p className="font-caveat text-lg sm:text-xl text-pink-500 text-center mt-2">
              {CONFIG.sisterName} 💕
            </p>
          </div>
        </motion.div>

        {/* Decorative ribbon */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6 md:mb-8"
        >
          <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-pink-300" />
          <span className="text-xl sm:text-2xl">🎀</span>
          <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-pink-300" />
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(244, 63, 94, 0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-pink-400 via-pink-500 to-rose-400 text-white font-semibold text-base sm:text-lg rounded-full shadow-xl shadow-pink-300/40 hover:shadow-pink-400/50 transition-all cursor-pointer"
        >
          Open the Scrapbook 📖
        </motion.button>
      </div>
    </section>
  );
}
