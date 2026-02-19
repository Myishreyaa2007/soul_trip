"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const Starfield = ({ triggerShootingStar }: { triggerShootingStar: boolean }) => {
    const [stars] = useState(() =>
        Array.from({ length: 150 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 0.5,
            duration: Math.random() * 3 + 2,
            opacity: Math.random() * 0.7 + 0.3
        }))
    );

    const [shootingStars, setShootingStars] = useState<{ id: number; top: number; left: number; angle: number }[]>([]);

    useEffect(() => {
        if (triggerShootingStar) {
            const id = Date.now();
            const newStar = {
                id,
                top: Math.random() * 40,
                left: Math.random() * 100,
                angle: Math.random() * 20 + 20 // 20-40 degrees
            };
            setShootingStars(prev => [...prev, newStar]);

            // Remove star after animation
            setTimeout(() => {
                setShootingStars(prev => prev.filter(s => s.id !== id));
            }, 1000);
        }
    }, [triggerShootingStar]);

    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {stars.map((s) => (
                <motion.div
                    key={s.id}
                    className="absolute bg-white rounded-full"
                    style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        width: s.size,
                        height: s.size,
                        opacity: s.opacity
                    }}
                    animate={{
                        opacity: [s.opacity * 0.3, s.opacity, s.opacity * 0.3],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        duration: s.duration,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            <AnimatePresence>
                {shootingStars.map((s) => (
                    <motion.div
                        key={s.id}
                        initial={{ x: "-100px", opacity: 0 }}
                        animate={{
                            x: "300px",
                            y: "150px",
                            opacity: [0, 1, 0]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute h-[2px] w-[100px] bg-gradient-to-r from-transparent via-white to-transparent"
                        style={{
                            top: `${s.top}%`,
                            left: `${s.left}%`,
                            transform: `rotate(${s.angle}deg)`
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

const Embers = () => {
    const [particles] = useState(() =>
        Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            duration: Math.random() * 12 + 8,
            delay: Math.random() * 5
        }))
    );

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-30">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute bg-orange-400 rounded-full blur-[1.5px]"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: ["20vh", "-120vh"],
                        opacity: [0, 0.6, 0],
                        rotate: [0, 180, 360]
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: -p.delay,
                        ease: "linear"
                    }}
                />
            ))}
        </div>
    );
};

export function JourneyBackground({ shootingStarTrigger = false }: { shootingStarTrigger?: boolean }) {
    return (
        <>
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_rgba(251,146,60,0.08)_0%,_transparent_60%)]" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#120c08] via-[#0a0705] to-[#050302]" />

                {/* Interior cabin fallback overlay */}
                <Image
                    src="/images/winter_cabin.png"
                    alt="Cabin View"
                    fill
                    className="object-cover opacity-10 blur-2xl scale-125 saturate-50"
                    priority
                />

                <Starfield triggerShootingStar={shootingStarTrigger} />

                <motion.div
                    animate={{ opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.02)_0%,_transparent_50%)]"
                />
            </div>
            <Embers />
        </>
    );
}
