"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Shield, Clock, MapPin, ArrowRight, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { JourneyBackground } from "@/components/JourneyBackground";
import { cn } from "@/lib/utils";

function CompletionContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get("mode") || "day";

    useEffect(() => {
        const duration = 5 * 1000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#f97316', '#ffffff', '#fb923c']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#f97316', '#ffffff', '#fb923c']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();
    }, []);

    const stats = [
        { label: "Places Explored", value: "3", icon: MapPin },
        { label: "Journey Duration", value: "4.5h", icon: Clock },
        { label: "Safety Score", value: "100%", icon: Shield, color: "text-emerald-400" },
    ];

    return (
        <div className="min-h-screen bg-[#0a0705] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
            <JourneyBackground />

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 w-full max-w-2xl space-y-12 text-center"
            >
                <div className="space-y-6">
                    <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        className="w-24 h-24 bg-emerald-500/20 rounded-[2.5rem] flex items-center justify-center mx-auto border border-emerald-500/20"
                    >
                        <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                    </motion.div>

                    <div className="space-y-2">
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl md:text-7xl font-display font-black tracking-tighter"
                        >
                            Odyssey Complete
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-white/40 text-lg font-medium italic"
                        >
                            Your soul has found its rhythm in Chennai
                        </motion.p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="p-6 bg-white/5 backdrop-blur-3xl border border-white/5 rounded-3xl space-y-2"
                        >
                            <stat.icon className={cn("w-5 h-5 mx-auto opacity-50", stat.color)} />
                            <p className="text-2xl font-black font-mono tracking-tighter">{stat.value}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="pt-8 space-y-4"
                >
                    {/* View Certificate Button */}
                    <button
                        onClick={() => router.push(`/certificate?mode=${mode}`)}
                        className="w-full py-6 bg-white text-black rounded-full font-black uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex items-center justify-center gap-3"
                    >
                        🏆 View Certificate <ArrowRight className="w-5 h-5" />
                    </button>
                    
                    {/* Journey Log Button */}
                    <button
                        onClick={() => router.push(`/journey?mode=${mode}`)}
                        className="w-full py-5 bg-white/5 border border-white/10 text-white rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                    >
                        📖 View Journey Log
                    </button>
                    
                    {/* Share Experience Button */}
                    <button
                        onClick={() => router.push(`/feedback?mode=${mode}`)}
                        className="w-full py-5 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-full font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-3"
                    >
                        ✨ Share Experience
                    </button>
                </motion.div>
            </motion.div>

            {/* Background decorative text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/5 pointer-events-none select-none uppercase tracking-tighter whitespace-nowrap">
                Soul Trip
            </div>
        </div>
    );
}

export default function CompletionPage() {
    return (
        <Suspense fallback={null}>
            <CompletionContent />
        </Suspense>
    );
}
