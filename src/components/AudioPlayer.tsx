import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const hasInteracted = useRef(false);

  useEffect(() => {
    // Attempt to autoplay
    const playAudio = async () => {
      if (audioRef.current && !isPlaying) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log("Autoplay blocked by browser. User interaction required.");
        }
      }
    };
    
    // One-time global interaction listener to unlock audio
    const handleInteraction = () => {
      if (!hasInteracted.current) {
        hasInteracted.current = true;
        playAudio();
      }
      document.removeEventListener("click", handleInteraction);
    };

    document.addEventListener("click", handleInteraction);
    
    return () => {
      document.removeEventListener("click", handleInteraction);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* 
        Currently playing a placeholder track.
        To use your own track, replace public/audio/ganpati-bgm.mp3 with your file.
      */}
      <audio 
        ref={audioRef} 
        src="/audio/ganpati-bgm.mp3" 
        loop 
        preload="auto" 
      />
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/30 bg-[#14061f]/80 text-xl shadow-[0_0_15px_rgba(245,199,107,0.3)] backdrop-blur-md transition-colors hover:bg-amber-500/20"
        aria-label="Toggle Background Music"
      >
        {isPlaying ? (
          <span className="text-amber-400">⏸</span>
        ) : (
          <span className="text-amber-400">🎵</span>
        )}
      </motion.button>
    </div>
  );
}
