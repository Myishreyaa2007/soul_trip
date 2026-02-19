"use client";

import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Headphones } from "lucide-react";

const StarField = () => {
    const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; duration: number; delay: number }[]>([]);

    useEffect(() => {
        const generatedStars = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 1,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2
        }));
        setStars(generatedStars);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute bg-white rounded-full opacity-0"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                    }}
                    animate={{
                        opacity: [0, 0.7, 0],
                        scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};

const AudioVisualizer = () => {
    return (
        <div className="flex items-center justify-center gap-1 h-8">
            {[1, 2, 3, 4, 3, 2, 1].map((bar, i) => (
                <motion.div
                    key={i}
                    className="w-1 bg-white/80 rounded-full"
                    animate={{ height: [10, 25, 10] }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        repeatType: "mirror",
                        delay: i * 0.1,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};

export default function Splash() {
    const router = useRouter();
    const [showDrag, setShowDrag] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const y = useMotionValue(0);

    // transform visuals based on drag
    const opacity = useTransform(y, [0, 100], [1, 0]);
    const scale = useTransform(y, [0, 100], [1, 0.9]);
    const glowOpacity = useTransform(y, [0, 100], [0, 0.8]);
    const dragTextOpacity = useTransform(y, [0, 50], [1, 0]);

    // Simple mouse parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const parallaxX = useTransform(mouseX, x => x * -1);
    const parallaxY = useTransform(mouseY, y => y * -1);


    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        mouseX.set((clientX - centerX) / 50);
        mouseY.set((clientY - centerY) / 50);
    };

    // Show drag UI after initial animations
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowDrag(true);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const handleDragEnd = (_: any, info: PanInfo) => {
        if (info.offset.y > 100) { // Dragged down sufficiently
            setIsExiting(true);
            setTimeout(() => {
                router.push("/hold");
            }, 1500);
        }
    };

    return (
        <div
            className="flex flex-col items-center justify-center min-h-screen bg-[#0a050f] relative overflow-hidden text-white selection:bg-purple-500/30"
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="absolute inset-0 z-0 origin-center"
                animate={isExiting ? { scale: 15, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: [0.64, 0, 0.78, 0] }} // Exponential-like ease for portal effect
            >
                <StarField />

                {/* Background Fog/Smoke Effect - Parallax */}
                <motion.div
                    style={{ x: mouseX, y: mouseY }}
                    animate={{ opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2e1065_0%,_transparent_70%)] opacity-40 pointer-events-none"
                />

                {/* Drag Glow Overlay */}
                <motion.div
                    style={{ opacity: glowOpacity }}
                    className="absolute inset-0 bg-gradient-to-b from-[#0a050f]/0 via-[#0a050f]/0 to-purple-900/40 pointer-events-none z-0"
                />

                {/* Main Content */}
                <motion.div
                    style={{ opacity, scale, x: parallaxX, y: parallaxY }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center space-y-12"
                >
                    {/* Logo Area */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="text-center"
                    >
                        <p className="text-sm tracking-[0.3em] font-light opacity-60 mb-[-0.5rem] uppercase text-purple-200">Welcome to</p>
                        <h1 className="text-7xl md:text-9xl font-display italic font-medium leading-none drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                            Soul<br />Trip
                        </h1>
                    </motion.div>

                    {/* Audio Visualizer & Headphones */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: showDrag ? 0 : 1 }}
                        transition={{ duration: 1, delay: showDrag ? 0 : 1 }}
                        className="flex flex-col items-center gap-6"
                    >
                        <div className="relative group cursor-pointer">
                            {/* Rotating Ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="w-24 h-24 rounded-full border border-white/20 border-t-white/80 border-l-white/50"
                            />
                            {/* Counter Rotating Ring */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-2 rounded-full border border-purple-500/20 border-b-purple-400/60"
                            />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <Headphones className="w-8 h-8 opacity-90 text-white drop-shadow-lg" />
                            </div>
                        </div>

                        <AudioVisualizer />

                        <div className="text-center space-y-2">
                            <p className="text-[10px] tracking-[0.2em] font-bold text-purple-200/80">IMMERSIVE EXPERIENCE</p>
                            <p className="text-[10px] tracking-[0.1em] opacity-50">Travel that feels, after dark</p>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Drag to Enter UI */}
            {showDrag && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isExiting ? { y: 100, opacity: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "circIn" }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-6"
                >
                    {/* Vertical Line */}
                    <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-white/30 to-white/10" />

                    {/* Draggable Handle */}
                    <motion.div
                        drag={!isExiting ? "y" : false} // Disable drag when exiting
                        dragConstraints={{ top: 0, bottom: 0 }}
                        dragElastic={{ top: 0, bottom: 0.5 }}
                        onDragEnd={handleDragEnd}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ cursor: "grabbing", scale: 0.95 }}
                        className="cursor-grab touch-none relative"
                    >
                        <div className="relative flex items-center justify-center w-16 h-16">
                            {/* Pulsing Rings */}
                            <motion.div
                                animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                                className="absolute inset-0 rounded-full border border-white/40"
                            />
                            <motion.div
                                animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                                className="absolute inset-0 rounded-full border border-purple-400/30"
                            />

                            {/* Inner Handle */}
                            <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,1)]" />

                            {/* Drag Indicator Text/Arrow */}
                            <motion.div
                                style={{ opacity: dragTextOpacity }}
                                className="absolute -bottom-8 whitespace-nowrap"
                            >
                                <p className="text-[10px] tracking-[0.4em] font-bold opacity-70">DRAG TO ENTER</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
}
