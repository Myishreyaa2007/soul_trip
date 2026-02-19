"use client";

import { use, Suspense, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CHENNAI_PLACES, Place, isNightTime, getPlaceDescription, getPlaceImage, getPlaceFeatures, getTimePeriod } from "@/data/places";

import { Shield, Clock, MapPin, Star, Phone, Activity, ArrowLeft, Heart, Sparkles, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { JourneyBackground } from "@/components/JourneyBackground";

function PlaceContent({ id }: { id: string }) {
    const router = useRouter();
    const [place, setPlace] = useState<Place | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [isNight, setIsNight] = useState(false);
    const [timePeriod, setTimePeriod] = useState<string>('');

    useEffect(() => {
        setIsMounted(true);
        setIsNight(isNightTime());
        setTimePeriod(getTimePeriod());
        
        // First try to get from sessionStorage (for API places)
        const storedPlace = sessionStorage.getItem('selectedPlace');
        if (storedPlace) {
            try {
                const parsed = JSON.parse(storedPlace);
                if (parsed.id === id) {
                    setPlace(parsed);
                    return;
                }
            } catch (e) {
                console.warn('Failed to parse stored place');
            }
        }
        
        // Fall back to static CHENNAI_PLACES
        const staticPlace = CHENNAI_PLACES.find((p) => p.id === id);
        if (staticPlace) {
            setPlace(staticPlace);
        }
    }, [id]);

    if (!isMounted) return null;
    if (!place) return <div className="text-white text-center pt-20 font-bold uppercase tracking-[0.5em] opacity-20">Soul Link Severed 🤷‍♂️</div>;

    // Get time-appropriate content
    const currentImage = getPlaceImage(place);
    const currentDescription = getPlaceDescription(place);
    const currentFeatures = getPlaceFeatures(place);

    return (
        <div className="min-h-screen pb-32 bg-[#0a0705] relative overflow-x-hidden text-white selection:bg-orange-500/30">
            <JourneyBackground />

            {/* Hero Image Section - uses time-appropriate image */}
            <div className="relative h-[55vh] w-full overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <img
                        src={currentImage}
                        alt={place.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0705] via-[#0a0705]/20 to-transparent" />
                </motion.div>

                <div className="absolute top-10 left-6 z-20">
                    <motion.button
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        whileHover={{ x: -5 }}
                        onClick={() => router.back()}
                        className="group flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-3xl rounded-full border border-white/10 text-xs font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                    >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back
                    </motion.button>
                </div>

                <div className="absolute bottom-10 left-6 right-6 z-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                    >
                        <div className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
                            <Sparkles className="w-3 h-3" />
                            Sanctuary Details
                        </div>
                        <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-none">
                            {place.name}
                        </h1>
                    </motion.div>
                </div>
            </div>

            {/* Content Container */}
            <div className="relative z-20 px-6 max-w-4xl mx-auto -mt-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Main Description */}
                    <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="md:col-span-2 space-y-8"
                    >
                        <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-10 border border-white/10 shadow-2xl space-y-6">
                            {/* Time indicator and tags */}
                            <div className="flex flex-wrap gap-2 items-center">
                                <span className={cn(
                                    "px-4 py-1.5 rounded-full flex items-center gap-2 font-black text-[10px] uppercase tracking-widest",
                                    isNight 
                                        ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30" 
                                        : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                )}>
                                    {isNight ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                                    {timePeriod}
                                </span>
                                {place.tags.map(tag => (
                                    <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 text-white/40 border border-white/5 font-black text-[10px] uppercase tracking-widest hover:text-orange-400 hover:border-orange-400/30 transition-colors">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {/* Time-appropriate description */}
                            <p className="text-xl text-white/60 leading-relaxed font-light italic">
                                "{currentDescription}"
                            </p>

                            {/* Time-appropriate features */}
                            <div className="flex flex-wrap gap-2">
                                {currentFeatures.map((feature) => (
                                    <span key={feature} className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-bold">
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 pt-6 border-t border-white/5 text-white/30 font-medium">
                                <MapPin className="w-5 h-5 text-orange-500" />
                                <span className="text-sm tracking-wide">{place.location?.address || "Chennai, Tamil Nadu"}</span>
                            </div>
                        </div>

                        {/* Info Cards Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <InfoCard icon={Clock} label="Window" value={place.bestTime || "Anytime"} />
                            <InfoCard
                                icon={Shield}
                                label="Security"
                                value={place.safetyLevel || "moderate"}
                                accent={place.safetyLevel === 'high' ? "text-emerald-400" : "text-amber-400"}
                            />
                            <InfoCard icon={Activity} label="Health" value={`${place.nearby?.hospitals ?? 1} km`} />
                            <InfoCard icon={Phone} label="Emergency" value={`${place.nearby?.police ?? 0.5} km`} />
                        </div>
                    </motion.div>

                    {/* Sidebar / Stats */}
                    <motion.div
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-8 border border-white/10 text-center space-y-4 shadow-2xl">
                            <div className="w-20 h-20 bg-orange-500 rounded-3xl mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(249,115,22,0.4)]">
                                <Star className="w-10 h-10 text-white fill-white" />
                            </div>
                            <div className="space-y-1">
                                <div className="text-5xl font-display font-black tracking-tighter">{place.rating}</div>
                                <div className="text-[10px] text-white/30 font-black uppercase tracking-[0.3em]">Soul Resonance Rating</div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-8 border border-white/10 space-y-6 shadow-2xl">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 border-b border-white/5 pb-4">Vesting Status</h4>
                            <div className="space-y-4">
                                <VibeCheck label="Atmosphere" score={92} />
                                <VibeCheck label="Spirituality" score={85} />
                                <VibeCheck label="Safety" score={place.safetyLevel === 'high' ? 98 : 75} />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-12 space-y-4"
                >
                    {/* Book Hotels Button */}
                    <button
                        onClick={() => router.push(`/hotels?place=${id}`)}
                        className="w-full py-5 bg-amber-500/20 text-amber-400 font-black text-xs uppercase tracking-[0.3em] rounded-full border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-4 group"
                    >
                        🏨 Book Hotels Nearby
                    </button>
                    
                    {/* Start Experience Button */}
                    <button
                        onClick={() => router.push(`/map?id=${id}`)}
                        className="w-full py-6 bg-white text-black font-black text-xs uppercase tracking-[0.4em] rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center gap-4 group"
                    >
                        🚀 Start Experience <Heart className="w-5 h-5 group-hover:fill-current group-hover:scale-125 transition-all" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
}

function InfoCard({ icon: Icon, label, value, accent }: { icon: any, label: string, value: string, accent?: string }) {
    return (
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/5 hover:border-white/20 transition-all group shadow-xl">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-white/40" />
                </div>
                <div>
                    <span className="text-[9px] text-white/20 font-black uppercase tracking-widest block mb-0.5">{label}</span>
                    <span className={cn("font-bold text-xs md:text-sm capitalize tracking-wide", accent || "text-white/60")}>{value}</span>
                </div>
            </div>
        </div>
    )
}

function VibeCheck({ label, score }: { label: string, score: number }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-white/40">
                <span>{label}</span>
                <span className="text-white/60">{score}%</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-orange-500/40"
                />
            </div>
        </div>
    )
}

export default function PlacePage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a0705] flex items-center justify-center font-bold text-white/10 uppercase tracking-[0.5em]">Attuning Essence...</div>}>
            <PlaceContent id={resolvedParams.id} />
        </Suspense>
    )
}
