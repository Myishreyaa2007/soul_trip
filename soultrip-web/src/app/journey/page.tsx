"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Shield, Star, Navigation, ArrowRight, Calendar, Sparkles } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { JourneyLayout } from "@/components/JourneyLayout";
import { cn } from "@/lib/utils";

const DAY_AGENDA = [
    {
        id: "marina-beach",
        time: "09:00 AM",
        name: "Marina Beach",
        activity: "Morning Walk & Sunrise",
        safety: "High Security",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80",
        dist: "0.0 km"
    },
    {
        id: "kapaleeshwarar-temple",
        time: "11:30 AM",
        name: "Kapaleeshwarar Temple",
        activity: "Dravidian Architecture Tour",
        safety: "Temple Patrol",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80",
        dist: "2.4 km"
    },
    {
        id: "govt-museum",
        time: "02:30 PM",
        name: "Government Museum",
        activity: "History & Art Exploration",
        safety: "CCTV Monitored",
        image: "https://images.unsplash.com/photo-1590432170364-53c480020612?auto=format&fit=crop&q=80",
        dist: "1.8 km"
    }
];

const NIGHT_AGENDA = [
    {
        id: "mylapore-heritage",
        time: "06:30 PM",
        name: "Heritage Walk",
        activity: "Cultural Narrative Tour",
        safety: "Group Assisted",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80",
        dist: "0.0 km"
    },
    {
        id: "evening-prayers",
        time: "08:00 PM",
        name: "Evening Prayers",
        activity: "Aarti at Kapaleeshwarar",
        safety: "Active Crowd",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80",
        dist: "0.5 km"
    },
    {
        id: "moonlit-walk",
        time: "10:00 PM",
        name: "Moonlit Beach Walk",
        activity: "Night Breeze & Reflection",
        safety: "Police Patrol Active",
        image: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?q=80&w=800&auto=format&fit=crop",
        dist: "3.2 km"
    }
];

function AgendaCard({ item, index, onNavigate }: { item: any, index: number, onNavigate: (id: string) => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative flex gap-6 p-6 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/5 hover:border-white/20 transition-all overflow-hidden"
        >
            {/* Time Stamp */}
            <div className="flex flex-col items-center justify-center min-w-[70px] border-r border-white/10 pr-6">
                <span className="text-sm font-black text-white">{item.time.split(' ')[0]}</span>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-tighter">{item.time.split(' ')[1]}</span>
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="text-xl font-display font-black text-white">{item.name}</h4>
                        <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{item.activity}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 rounded-full text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                        <Shield className="w-3 h-3" />
                        {item.safety}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                        <MapPin className="w-3 h-3" />
                        {item.dist}
                    </div>
                </div>
            </div>

            {/* Action */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(item.id)}
                className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors self-center"
            >
                <Navigation className="w-6 h-6" />
            </motion.button>

            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[40px] -mr-16 -mt-16 group-hover:bg-orange-500/10 transition-colors" />
        </motion.div>
    );
}

function JourneyContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get("mode") || "day";
    const agenda = mode === "day" ? DAY_AGENDA : NIGHT_AGENDA;

    const handleNavigate = (id: string) => {
        router.push(`/map?id=${id}&mode=${mode}`);
    };

    return (
        <JourneyLayout>
            <div className="min-h-screen py-20 px-6 bg-[#0a0705] text-white selection:bg-orange-500/30 overflow-x-hidden">
                <JourneyBackground />

                <div className="relative z-10 w-full max-w-4xl mx-auto space-y-12">
                    <header className="space-y-6">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-bold uppercase tracking-[0.4em] text-white/50"
                        >
                            <Calendar className="w-3 h-3 text-orange-500" />
                            Live Timeline • {mode} Mode
                        </motion.div>

                        <div className="space-y-4">
                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-7xl font-display font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30 leading-tight"
                            >
                                Your Soul Agenda
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-white/20 text-lg font-light tracking-[0.2em] uppercase italic"
                            >
                                Optimized paths for {mode === 'day' ? 'vibrant discovery' : 'mystic nights'}
                            </motion.p>
                        </div>
                    </header>

                    <div className="space-y-6">
                        {agenda.map((item, index) => (
                            <AgendaCard
                                key={item.id}
                                item={item}
                                index={index}
                                onNavigate={handleNavigate}
                            />
                        ))}
                    </div>

                    {/* Completed Experiences Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="space-y-6 pt-8 border-t border-white/5"
                    >
                        <h3 className="text-xl font-display font-black text-emerald-400 flex items-center gap-2">
                            ✅ Completed Experiences
                        </h3>
                        
                        {/* Completed Journey Card */}
                        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-[2rem] p-6 space-y-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-lg font-bold text-white">🏖️ Marina Beach Morning Walk</h4>
                                    <div className="flex items-center gap-3 text-xs text-white/40 mt-1">
                                        <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">🏆 Calm Badge</span>
                                        <span>⭐ 5/5</span>
                                        <span>Today</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-white/50 italic text-sm leading-relaxed">
                                "Absolutely peaceful! The sunrise was magical and I felt so relaxed. Perfect way to start the day in Chennai."
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-[2rem] p-6 space-y-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-lg font-bold text-white">🏛️ Kapaleeshwarar Temple Visit</h4>
                                    <div className="flex items-center gap-3 text-xs text-white/40 mt-1">
                                        <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30">🏆 Spiritual Badge</span>
                                        <span>⭐ 5/5</span>
                                        <span>Yesterday</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-white/50 italic text-sm leading-relaxed">
                                "The temple architecture is breathtaking. I felt a deep spiritual connection and learned so much about Tamil culture."
                            </p>
                        </div>
                    </motion.div>

                    {/* Your Achievements Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="space-y-6 pt-8 border-t border-white/5"
                    >
                        <h3 className="text-xl font-display font-black text-amber-400 flex items-center gap-2">
                            🏆 Your Achievements
                        </h3>
                        
                        <div className="flex flex-wrap gap-3">
                            <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30 font-bold text-sm">😌 Calm Explorer</span>
                            <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30 font-bold text-sm">🙏 Spiritual Seeker</span>
                            <span className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full border border-amber-500/30 font-bold text-sm">🌅 Early Bird</span>
                            <span className="px-4 py-2 bg-slate-500/20 text-slate-400 rounded-full border border-slate-500/30 font-bold text-sm">🌙 Night Explorer</span>
                        </div>
                    </motion.div>

                    {/* Your Stats Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75 }}
                        className="space-y-6 pt-8 border-t border-white/5"
                    >
                        <h3 className="text-xl font-display font-black text-rose-400 flex items-center gap-2">
                            📊 Your Stats
                        </h3>
                        
                        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-white/5">
                                <span className="text-white/50">🎯 Total Experiences</span>
                                <span className="font-bold text-white">2</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/5">
                                <span className="text-white/50">💝 Favorite Emotion</span>
                                <span className="font-bold text-white">Calm</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/5">
                                <span className="text-white/50">🏙️ Cities Explored</span>
                                <span className="font-bold text-white">Chennai</span>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <span className="text-white/50">🛡️ Safety Score</span>
                                <span className="font-bold text-emerald-400">100% ✅</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="p-8 bg-gradient-to-br from-orange-500/10 to-transparent rounded-[2.5rem] border border-orange-500/10 flex flex-col md:flex-row items-center justify-between gap-8"
                    >
                        <div className="space-y-2">
                            <h3 className="text-2xl font-display font-black text-white">Ready to begin?</h3>
                            <p className="text-white/40 text-sm font-medium">Your 100% safety score is our priority.</p>
                        </div>
                        <button
                            onClick={() => handleNavigate(agenda[0].id)}
                            className="px-10 py-5 bg-white text-black rounded-full font-black uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95 flex items-center gap-3"
                        >
                            Start First Stop <ArrowRight className="w-5 h-5" />
                        </button>
                    </motion.div>
                </div>
            </div>
        </JourneyLayout>
    );
}

export default function JourneyPage() {
    return (
        <Suspense fallback={null}>
            <JourneyContent />
        </Suspense>
    );
}
