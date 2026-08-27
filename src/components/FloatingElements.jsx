import { motion } from "framer-motion";
import { useMemo } from "react";

const STICKERS = ["⭐", "💖", "🎀", "✨", "🌟", "💫", "🌸", "🦋", "💕", "💗"];

export default function FloatingElements() {
  const elements = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      sticker: STICKERS[i % STICKERS.length],
      x: Math.random() * 95,
      y: Math.random() * 90,
      size: 16 + Math.random() * 16,
      duration: 4 + Math.random() * 4,
      delay: Math.random() * 3,
      rotate: Math.random() * 40 - 20,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute no-select"
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            fontSize: `${el.size}px`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, el.rotate, -el.rotate, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut",
          }}
        >
          {el.sticker}
        </motion.div>
      ))}
    </div>
  );
}
