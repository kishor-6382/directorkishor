import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Film, Clapperboard, Video, Aperture, Gem } from 'lucide-react';
import { useEffect, useState } from 'react';

const CinematicIcons = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -600]);

    // Icon set including emojis for requested specific items
    const icons = [
        // Left side
        { Component: () => <span className="text-4xl">🔫</span>, top: '10%', left: '5%', delay: 0 },
        { Component: () => <Film className="w-12 h-12 text-cinematic-gold/20" />, top: '25%', left: '15%', delay: 2 },
        { Component: () => <span className="text-4xl">🌹</span>, top: '40%', left: '8%', delay: 4 },
        { Component: () => <Clapperboard className="w-16 h-16 text-cinematic-gold/10" />, top: '55%', left: '12%', delay: 1 },
        { Component: () => <span className="text-4xl">💎</span>, top: '70%', left: '4%', delay: 3 },
        { Component: () => <Camera className="w-10 h-10 text-cinematic-gold/20" />, top: '85%', left: '18%', delay: 5 },

        // Right side
        { Component: () => <span className="text-4xl">🎥</span>, top: '15%', right: '8%', delay: 1 },
        { Component: () => <span className="text-4xl">👑</span>, top: '30%', right: '15%', delay: 3 },
        { Component: () => <Video className="w-14 h-14 text-cinematic-gold/10" />, top: '45%', right: '5%', delay: 0 },
        { Component: () => <span className="text-4xl">💰</span>, top: '60%', right: '12%', delay: 2 },
        { Component: () => <Aperture className="w-12 h-12 text-cinematic-gold/20" />, top: '75%', right: '8%', delay: 4 },
        { Component: () => <span className="text-4xl">🌹</span>, top: '90%', right: '15%', delay: 1 },
    ];

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {icons.map((item, index) => {
                const IconComponent = item.Component;
                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{
                            opacity: [0.1, 0.3, 0.1],
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 5 + Math.random() * 5,
                            repeat: Infinity,
                            delay: item.delay,
                            ease: "easeInOut"
                        }}
                        style={{
                            position: 'absolute',
                            top: item.top,
                            left: item.left,
                            right: item.right,
                            y: index % 3 === 0 ? y1 : index % 3 === 1 ? y2 : y3
                        }}
                        className="opacity-20 blur-[1px] grayscale hover:grayscale-0 transition-all duration-500"
                    >
                        <IconComponent />
                    </motion.div>
                );
            })}

            {/* Film Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}>
            </div>
        </div>
    );
};

export default CinematicIcons;
