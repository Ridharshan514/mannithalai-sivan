import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxImageProps {
    src: string;
    alt: string;
    className?: string;
    speed?: number; // Lower is slower, 1 is normal scroll speed. e.g. 0.5
}

const ParallaxImage = ({ src, alt, className = '', speed = 0.5 }: ParallaxImageProps) => {
    const ref = useRef(null);

    // Track scroll position relative to this component's position in the viewport
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Transform the scroll progress (0 to 1) into a pixel translation
    // We make the image taller than its container and move it vertically
    const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            <motion.img
                src={src}
                alt={alt}
                style={{ y }}
                // make the image 140% height so it has room to translate up and down without showing background
                className="absolute inset-x-0 -top-[20%] w-full h-[140%] object-cover"
            />
        </div>
    );
};

export default ParallaxImage;
