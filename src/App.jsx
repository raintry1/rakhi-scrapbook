import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CONFIG from "./config";
import PasscodeEntry from "./components/PasscodeEntry";
import WelcomeScreen from "./components/WelcomeScreen";
import AwardCertificate from "./components/AwardCertificate";
import VinylLetter from "./components/VinylLetter";
import MemoryJar from "./components/MemoryJar";
import ClosingSection from "./components/ClosingSection";
import MusicToggle from "./components/MusicToggle";
import FloatingElements from "./components/FloatingElements";

const pageVariants = {
  initial: { opacity: 0, scale: 0.97 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

const PAGES = [
  { id: "passcode", Component: PasscodeEntry },
  { id: "welcome", Component: WelcomeScreen },
  { id: "award", Component: AwardCertificate },
  { id: "vinyl", Component: VinylLetter },
  { id: "memory", Component: MemoryJar },
  { id: "closing", Component: ClosingSection },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const nextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, PAGES.length - 1));
  }, []);

  const handleUnlock = useCallback(() => {
    setUnlocked(true);
    setCurrentPage(1);
  }, []);

  const CurrentComponent = PAGES[currentPage]?.Component;

  return (
    <div className="min-h-dvh relative overflow-hidden stripe-bg">
      <FloatingElements />

      {unlocked && <MusicToggle audioUrl={CONFIG.audioUrl} youtubeId={CONFIG.youtubeId} />}

      {/* Page navigation dots */}
      {unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 backdrop-blur-md border border-pink-200/30 max-w-[90vw]"
        >
          {PAGES.slice(1).map((page, i) => (
            <button
              key={page.id}
              onClick={() => setCurrentPage(i + 1)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentPage === i + 1
                  ? "bg-pink-500 w-5 sm:w-6"
                  : "bg-pink-300/50 hover:bg-pink-300 w-2"
              }`}
              title={page.id}
            />
          ))}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={PAGES[currentPage]?.id || "passcode"}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="relative z-10 min-h-dvh"
        >
          {CurrentComponent && (
            <CurrentComponent onNext={nextPage} onUnlock={handleUnlock} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
