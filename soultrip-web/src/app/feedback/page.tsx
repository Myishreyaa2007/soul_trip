"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart, Shield, MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { cn } from "@/lib/utils";

const FEELINGS = [
    { emoji: "🤩", label: "Amazed", color: "from-orange-400 to-amber-600" },
    { emoji: "😌", label: "Peaceful", color: "from-emerald-400 to-teal-600" },
    { emoji: "💖", label: "Healed", color: "from-rose-400 to-pink-600" },
    { emoji: "✨", label: "Spiritual", color: "from-violet-400 to-purple-600" },
    { emoji: "🦁", label: "Brave", color: "from-blue-400 to-indigo-600" },
];

function FeedbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get("mode") || "day";
    const [selectedFeeling, setSelectedFeeling] = useState<string | null>(null);
    const [safetyRating, setSafetyRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const handleSubmit = () => {
        router.push(`/certificate?feeling=${selectedFeeling}&safety=${safetyRating}&mode=${mode}`);
    };

    return (
        <div className="min-h-screen bg-[#0a0705] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
            <JourneyBackground />

            <div className="relative z-10 w-full max-w-2xl space-y-12">
                <header className="text-center space-y-6">
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-bold uppercase tracking-[0.4em] text-white/50"
                    >
                        <Heart className="w-3 h-3 text-rose-500" />
                        Final Reflection • Journey End
                    </motion.div>

                    <div className="space-y-2">
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-display font-black tracking-tighter"
                        >
                            Inner Echo
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/20 text-lg font-light tracking-[0.2em] uppercase italic"
                        >
                            How did the path resonate with your spirit?
                        </motion.p>
                    </div>
                </header>

                <div className="space-y-12">
                    {/* Feeling Selection */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-white/10" />
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/40">The Vibration</h3>
                        </div>
                        <div className="grid grid-cols-5 gap-4">
                            {FEELINGS.map((feel, i) => (
                                <motion.button
                                    key={feel.label}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 + (i * 0.05) }}
                                    onClick={() => setSelectedFeeling(feel.label)}
                                    className={cn(
                                        "relative aspect-square rounded-3xl flex flex-col items-center justify-center gap-2 transition-all duration-500 group overflow-hidden border",
                                        selectedFeeling === feel.label
                                            ? "bg-white/10 border-white/20 scale-105 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                                            : "bg-white/5 border-white/5 hover:border-white/10"
                                    )}
                                >
                                    <span className={cn(
                                        "text-3xl transition-transform duration-500",
                                        selectedFeeling === feel.label ? "scale-125" : "group-hover:scale-110"
                                    )}>
                                        {feel.emoji}
                                    </span>
                                    <span className={cn(
                                        "text-[10px] font-bold uppercase tracking-widest transition-opacity",
                                        selectedFeeling === feel.label ? "opacity-100" : "opacity-30 group-hover:opacity-60"
                                    )}>
                                        {feel.label}
                                    </span>
                                    {selectedFeeling === feel.label && (
                                        <motion.div
                                            layoutId="feeling-bg"
                                            className={cn("absolute inset-0 bg-gradient-to-br opacity-10 -z-10", feel.color)}
                                        />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </section>

                    {/* Safety Rating */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-white/10" />
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/40">The Shield</h3>
                        </div>
                        <div className="bg-white/5 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-10 flex flex-col items-center gap-6">
                            <p className="text-white/40 text-sm font-medium">Rate your safety experience during this trip</p>
                            <div className="flex gap-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <motion.button
                                        key={star}
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        onClick={() => setSafetyRating(star)}
                                        className="relative"
                                    >
                                        <Star
                                            className={cn(
                                                "w-10 h-10 transition-all duration-300",
                                                star <= (hoverRating || safetyRating)
                                                    ? "fill-orange-400 text-orange-400 drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                                                    : "text-white/10"
                                            )}
                                        />
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Submit */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="pt-8"
                    >
                        <button
                            disabled={!selectedFeeling || safetyRating === 0}
                            onClick={handleSubmit}
                            className="w-full py-6 bg-white text-black rounded-[2rem] font-black uppercase tracking-[0.2em] text-lg hover:bg-orange-500 hover:text-white transition-all disabled:opacity-20 disabled:pointer-events-none flex items-center justify-center gap-3 group"
                        >
                            Seal Memories <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default function FeedbackPage() {
    return (
        <Suspense fallback={null}>
            <FeedbackContent />
        </Suspense>
    );
}
