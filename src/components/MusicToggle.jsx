import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import YouTubePlayer from "./YouTubePlayer";

export default function MusicToggle({ audioUrl, youtubeId }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const audioRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const useYouTube = !!youtubeId;

  // Fallback audio setup (used if no youtube or as backup)
  useEffect(() => {
    if (useYouTube) return; // YouTube handles it
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.3;
    audio.src = audioUrl;
    audio.load();
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [audioUrl, useYouTube]);

  const handleYtReady = useCallback((player) => {
    ytPlayerRef.current = player;
    setYtReady(true);
  }, []);

  const toggle = useCallback(() => {
    if (useYouTube) {
      // YouTube controls via state - YouTubePlayer watches isPlaying
      setIsPlaying((prev) => !prev);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const p = audio.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    }
  }, [isPlaying, useYouTube]);

  return (
    <>
      {useYouTube && (
        <YouTubePlayer
          videoId={youtubeId}
          isPlaying={isPlaying}
          onReady={handleYtReady}
        />
      )}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggle}
        className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full bg-white/50 backdrop-blur-md border border-pink-200/50 flex items-center justify-center shadow-lg shadow-pink-200/20 hover:bg-pink-100/60 transition-colors cursor-pointer"
        title={isPlaying ? "Mute music" : "Play music"}
      >
        {isPlaying ? (
          <div className="flex items-center gap-[3px]">
            {[1, 2, 3].map((bar) => (
              <motion.div
                key={bar}
                className="w-[3px] bg-pink-500 rounded-full"
                animate={{ height: [6, 14, 6] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: bar * 0.15,
                }}
              />
            ))}
          </div>
        ) : (
          <span className="text-lg">🔇</span>
        )}
      </motion.button>
    </>
  );
}
