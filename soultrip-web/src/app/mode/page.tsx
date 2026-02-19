"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, AlertTriangle, ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { JourneyBackground } from "@/components/JourneyBackground";

function ModeCard({ title, description, icon: Icon, image, isSelected, onClick, accents, isRecommended }: {
    title: string,
    description: string,
    icon: any,
    image: string,
    isSelected: boolean,
    onClick: () => void,
    accents: string,
    isRecommended?: boolean
}) {
    return (
        <motion.div
            variants={{
                hidden: { y: 40, opacity: 0, scale: 0.95 },
                show: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 20 } }
            }}
            whileHover={{ y: -10, transition: { duration: 0.4 } }}
            onClick={onClick}
            className={cn(
                "group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl border transition-all duration-500",
                isSelected ? "border-white/40 ring-4 ring-white/10" : "border-white/5 hover:border-white/20"
            )}
        >
            {/* Recommended Badge */}
            {isRecommended && (
                <div className="absolute top-6 left-6 z-20 px-3 py-1.5 bg-orange-500 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-lg animate-pulse">
                    Recommended Now
                </div>
            )}
            
            {/* Background Image */}
            <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className={cn(
                        "object-cover transition-all duration-700",
                        isSelected ? "saturate-100 brightness-90" : "saturate-[0.8] brightness-75 group-hover:saturate-100 group-hover:brightness-90"
                    )}
                    unoptimized={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
            </div>

            {/* Glowing Accent */}
            <div
                className={cn(
                    "absolute inset-0 opacity-0 transition-opacity duration-700 pointer-events-none",
                    isSelected ? "opacity-100" : "group-hover:opacity-100"
                )}
                style={{ background: `radial-gradient(circle at center, ${accents}, transparent 70%)` }}
            />

            {/* Content */}
            <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-all">
                    <Icon className={cn("w-8 h-8 transition-transform group-hover:scale-110", isSelected ? "text-white" : "text-white/70 group-hover:text-white")} />
                </div>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <motion.h3 className="text-4xl font-display font-black tracking-tight leading-none group-hover:translate-x-2 transition-transform duration-500">
                            {title}
                        </motion.h3>
                        <p className="text-white/50 text-base font-medium leading-relaxed group-hover:text-white/80 transition-colors">
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            {/* Selected Checkmark Overlay */}
            <AnimatePresence>
                {isSelected && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute top-6 right-6 z-20"
                    >
                        <div className="bg-white rounded-full p-2 shadow-lg">
                            <ArrowRight className="w-6 h-6 text-black" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function ModeContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const emotion = searchParams.get("emotion") || "calm";
    const [selectedMode, setSelectedMode] = useState<"day" | "night" | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [currentTimeMode, setCurrentTimeMode] = useState<"day" | "night">("day");

    useEffect(() => {
        setIsMounted(true);
        
        // Auto-detect day/night based on current time
        const hour = new Date().getHours();
        const isNight = hour >= 18 || hour < 6; // 6 PM to 6 AM is night
        const detectedMode = isNight ? "night" : "day";
        setCurrentTimeMode(detectedMode);
        
        // Auto-select the recommended mode
        setSelectedMode(detectedMode);
    }, []);

    const handleContinue = () => {
        if (selectedMode) {
            router.push(`/discovery?emotion=${emotion}&mode=${selectedMode}`);
        }
    };

    if (!isMounted) return null;

    return (
        <div className="min-h-screen py-20 px-6 bg-[#0a0705] flex flex-col items-center relative overflow-hidden text-white selection:bg-orange-500/30">
            <JourneyBackground />

            <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
                <header className="text-center space-y-6 mb-20 max-w-3xl">
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-bold uppercase tracking-[0.4em] text-white/50"
                    >
                        <Clock className="w-3 h-3 text-orange-500" />
                        Navigation • Step 02
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-4"
                    >
                        <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30 leading-tight">
                            Temporal Vibe
                        </h1>
                        <p className="text-white/20 text-xl font-light tracking-[0.2em] uppercase italic px-4">
                            When should your soul journey unfold?
                        </p>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex justify-center"
                        >
                            <div className={cn(
                                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider",
                                currentTimeMode === "day" 
                                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" 
                                    : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                            )}>
                                {currentTimeMode === "day" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                                Current Time: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} ({currentTimeMode === "day" ? "Daytime" : "Evening"})
                            </div>
                        </motion.div>
                    </motion.div>
                </header>

                <motion.div
                    variants={{
                        hidden: { opacity: 0 },
                        show: {
                            opacity: 1,
                            transition: { staggerChildren: 0.2 }
                        }
                    }}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl"
                >
                    <ModeCard
                        title="Day Trip"
                        description="Vibrant landscapes, crisp photos, and sunlit serenity. Perfect for outdoor exploration."
                        icon={Sun}
                        image="/images/day_sun.png"
                        isSelected={selectedMode === "day"}
                        onClick={() => setSelectedMode("day")}
                        accents="rgba(245, 158, 11, 0.4)"
                        isRecommended={currentTimeMode === "day"}
                    />

                    <ModeCard
                        title="Night Life"
                        description="City lights, quiet reflections, and cool breezes. An intimate journey under the stars."
                        icon={Moon}
                        image="https://images.unsplash.com/photo-1532693322450-2cb5c511067d?q=80&w=800&auto=format&fit=crop"
                        isSelected={selectedMode === "night"}
                        onClick={() => setSelectedMode("night")}
                        accents="rgba(79, 70, 229, 0.4)"
                        isRecommended={currentTimeMode === "night"}
                    />
                </motion.div>

                <AnimatePresence>
                    {selectedMode === "night" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="mt-12 p-6 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 flex items-start gap-4 max-w-xl shadow-2xl"
                        >
                            <div className="p-3 bg-orange-500/20 rounded-2xl">
                                <AlertTriangle className="w-6 h-6 text-orange-500" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-white tracking-wide">Stellar Safety</h4>
                                <p className="text-sm text-white/40 font-medium leading-relaxed">
                                    We'll suggest well-lit paths and enable companion tracking for your evening odyssey.
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-20 h-20">
                    <AnimatePresence>
                        {selectedMode && (
                            <motion.button
                                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                                onClick={handleContinue}
                                className="px-12 py-5 bg-white text-black rounded-full font-black text-lg tracking-widest uppercase hover:bg-orange-500 hover:text-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-95 flex items-center gap-3"
                            >
                                Ignite Path <ArrowRight className="w-6 h-6" />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

export default function ModePage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a0705] flex items-center justify-center font-bold text-white/20 uppercase tracking-[0.5em]">Tuning Vibe...</div>}>
            <ModeContent />
        </Suspense>
    )
}
