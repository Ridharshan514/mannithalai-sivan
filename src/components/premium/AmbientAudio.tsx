import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const AmbientAudio = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    // We use a high-quality free temple bell/chanting ambiance placeholder
    // In a real production environment, you would replace this with a local asset.
    const audioSrc = "https://cdn.pixabay.com/download/audio/2022/10/30/audio_b2f9fa0256.mp3?filename=singing-bowl-and-bells-123497.mp3";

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

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.3; // Keep it subtle ambient volume
        }
    }, []);

    return (
        <>
            <audio
                ref={audioRef}
                src={audioSrc}
                loop
                autoPlay={false} // Autoplay is usually blocked by browsers anyway
            />
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                onClick={togglePlay}
                className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-cosmic/80 backdrop-blur-md border border-gold/20 text-gold shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:scale-110 transition-all group"
                aria-label={isPlaying ? "Mute ambient audio" : "Play ambient audio"}
            >
                {isPlaying ? (
                    <Volume2 className="w-5 h-5 group-hover:text-gold-light" />
                ) : (
                    <VolumeX className="w-5 h-5 group-hover:text-gold-light" />
                )}

                {/* Animated pulse rings when playing */}
                {isPlaying && (
                    <>
                        <motion.div
                            className="absolute inset-0 rounded-full border border-gold/30"
                            animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                        />
                        <motion.div
                            className="absolute inset-0 rounded-full border border-gold/20"
                            animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1 }}
                        />
                    </>
                )}
            </motion.button>
        </>
    );
};

export default AmbientAudio;
