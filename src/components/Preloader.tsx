import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // In a real app, you might wait for fonts or images to load.
        // Here we'll just simulate a purposeful premium delay.
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cosmic"
                >
                    {/* Subtle background glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/10 via-cosmic to-cosmic opacity-50" />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative z-10 flex flex-col items-center"
                    >
                        {/* Om Symbol SVG / Animation */}
                        <motion.div
                            animate={{
                                opacity: [0.5, 1, 0.5],
                                scale: [0.95, 1.05, 0.95]
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="mb-8 relative"
                        >
                            <span className="text-8xl text-gold font-sanskrit block drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
                                ॐ
                            </span>
                        </motion.div>

                        {/* Typography */}
                        <h1 className="font-sacred text-2xl md:text-3xl text-gold/90 tracking-widest uppercase mb-3">
                            மண்ணித்தலை சிவன் கோவில்
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="font-sanskrit text-xs text-cosmic-foreground/50 tracking-[0.4em] uppercase"
                        >
                            மண்ணித்தலை, பூநகரி
                        </motion.p>
                    </motion.div>

                    {/* Loading Progress Line */}
                    <motion.div
                        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-cosmic-foreground/10 overflow-hidden"
                    >
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: "0%" }}
                            transition={{ duration: 2.2, ease: "circInOut" }}
                            className="w-full h-full bg-gold/70"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
