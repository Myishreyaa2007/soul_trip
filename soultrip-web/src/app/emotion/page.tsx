"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Sparkles, Sun, Wind, Cloud, Stars, Heart } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";

const EMOTIONS = [
    {
        id: "calm",
        label: "Calm",
        emoji: "🌿",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop",
        glowColor: "rgba(16, 185, 129, 0.5)", // Emerald
        icon: Wind
    },
    {
        id: "spiritual",
        label: "Spiritual",
        emoji: "🕉️",
        image: "/images/spiritual_temple.png",
        glowColor: "rgba(139, 92, 246, 0.5)", // Violet
        icon: Stars
    },
    {
        id: "joyful",
        label: "Joy",
        emoji: "🎉",
        image: "/images/joy_themepark.png",
        glowColor: "rgba(245, 158, 11, 0.5)", // Amber
        icon: Sun
    },
    {
        id: "adventure",
        label: "Wild",
        emoji: "⚡",
        image: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=800&auto=format&fit=crop",
        glowColor: "rgba(220, 38, 38, 0.5)", // Red
        icon: Cloud
    },
    {
        id: "healing",
        label: "Heal",
        emoji: "💙",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
        glowColor: "rgba(59, 130, 246, 0.5)", // Blue
        icon: Heart
    },
    {
        id: "solo",
        label: "Solo",
        emoji: "🌙",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
        glowColor: "rgba(249, 115, 22, 0.5)", // Orange
        icon: Sparkles
    },
];

function PremiumEmotionCard({ emotion, onClick, onHover }: { emotion: any, onClick: () => void, onHover: () => void }) {
    const Icon = emotion.icon;

    return (
        <motion.div
            variants={{
                hidden: { y: 40, opacity: 0, scale: 0.95 },
                show: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 20 } }
            }}
            whileHover={{ y: -10, transition: { duration: 0.4 } }}
            onMouseEnter={onHover}
            onClick={onClick}
            className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl border border-white/5 hover:border-white/20 transition-colors duration-500"
        >
            {/* Background Image */}
            <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110 bg-zinc-900">
                <img
                    src={emotion.image}
                    alt={emotion.label}
                    className="absolute inset-0 w-full h-full object-cover saturate-[0.8] brightness-75 group-hover:saturate-100 group-hover:brightness-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />
            </div>

            {/* Glowing Hover Effect */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: `radial-gradient(circle at center, ${emotion.glowColor}, transparent 70%)` }}
            />

            {/* Content Overlay */}
            <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                    <motion.div
                        whileHover={{ rotate: 15 }}
                        className="w-14 h-14 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-all"
                    >
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                    </motion.div>
                    <span className="text-4xl filter drop-shadow-2xl group-hover:scale-125 transition-transform duration-500 opacity-60 group-hover:opacity-100">
                        {emotion.emoji}
                    </span>
                </div>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <motion.h3 className="text-4xl font-display font-black tracking-tight leading-none group-hover:translate-x-2 transition-transform duration-500">
                            {emotion.label}
                        </motion.h3>
                        <p className="text-white/40 text-sm font-bold tracking-[0.2em] uppercase transition-colors group-hover:text-white/60">
                            Resonate • Explore
                        </p>
                    </div>
                </div>
            </div>

            {/* Inner Glass Border */}
            <div className="absolute inset-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </motion.div>
    );
}

export default function EmotionPage() {
    const router = useRouter();
    const [isMounted, setIsMounted] = useState(false);
    const [shootingStarTrigger, setShootingStarTrigger] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleSelect = (emotionId: string) => {
        router.push(`/mode?emotion=${emotionId}`);
    };

    const triggerStar = useCallback(() => {
        setShootingStarTrigger(true);
        setTimeout(() => setShootingStarTrigger(false), 100);
    }, []);

    if (!isMounted) return null;

    return (
        <div className="min-h-screen py-20 px-6 bg-[#0a0705] flex flex-col items-center relative overflow-hidden text-white selection:bg-orange-500/30">
            <JourneyBackground shootingStarTrigger={shootingStarTrigger} />

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
                <header className="text-center space-y-6 mb-20 max-w-3xl">
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-bold uppercase tracking-[0.4em] text-white/50"
                    >
                        <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
                        Navigation • Step 01
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-4"
                    >
                        <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30 leading-tight">
                            Inner Resonance
                        </h1>
                        <p className="text-white/20 text-xl font-light tracking-[0.2em] uppercase italic">
                            Select the vibration of your spirit
                        </p>
                    </motion.div>
                </header>

                <motion.div
                    variants={{
                        hidden: { opacity: 0 },
                        show: {
                            opacity: 1,
                            transition: { staggerChildren: 0.15 }
                        }
                    }}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full"
                >
                    {EMOTIONS.map((emotion) => (
                        <PremiumEmotionCard
                            key={emotion.id}
                            emotion={emotion}
                            onHover={triggerStar}
                            onClick={() => handleSelect(emotion.id)}
                        />
                    ))}
                </motion.div>

                {/* Footer hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-24 text-white/10 text-xs font-bold tracking-[0.5em] uppercase pointer-events-none"
                >
                    Soul Trip • Atmospheric Experience
                </motion.div>
            </div>
        </div>
    );
}
