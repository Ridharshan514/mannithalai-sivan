import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface RevealTextProps {
    text: string;
    className?: string;
    delay?: number;
    highlightWords?: string[]; // Words to highlight in gold
}

const RevealText = ({ text, className = '', delay = 0, highlightWords = [] }: RevealTextProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    // Split text by spaces to animate word by word
    const words = text.split(" ");

    // Animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: delay,
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 40, rotateX: -40 },
        show: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: { type: 'spring' as const, stiffness: 200, damping: 20 }
        }
    };

    return (
        <motion.div
            ref={ref}
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className={`flex flex-wrap ${className}`}
            style={{ perspective: 1000 }} // Gives 3D rotation effect
        >
            {words.map((word, index) => {
                const isHighlight = highlightWords.some(hw => hw.toLowerCase() === word.replace(/[^a-zA-Z]/g, '').toLowerCase());

                return (
                    <span key={index} className="overflow-visible inline-block mr-[0.25em] mb-[0.15em] pb-[0.1em]">
                        <motion.span
                            variants={item}
                            className={`inline-block ${isHighlight ? 'text-gold drop-shadow-lg' : ''}`}
                        >
                            {word}
                        </motion.span>
                    </span>
                );
            })}
        </motion.div>
    );
};

export default RevealText;
