"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, Map, Heart, Shield, LogOut, Clock, Sparkles, Award, ArrowRight } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { cn } from "@/lib/utils";

const STATS = [
    { label: "Total Explored", value: "24h", icon: Clock },
    { label: "Favorite Vibe", value: "Spiritual", icon: Heart },
    { label: "Safe Journeys", value: "12", icon: Shield },
];

const JOURNEY_LOG = [
    { id: 1, name: "Temple Odyssey", date: "Oct 24", emotion: "Peaceful", rating: 5 },
    { id: 2, name: "Night Shore", date: "Oct 21", emotion: "Amazed", rating: 4 },
];

export default function ProfilePage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-[#0a0705] p-6 pb-24 text-white relative overflow-hidden">
            <JourneyBackground />

            <div className="max-w-2xl mx-auto space-y-12 relative z-10">
                <header className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-display font-black tracking-tighter">Traveler Hub</h1>
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em]">Soul Statistics • v1.0</p>
                    </div>
                    <button
                        onClick={() => router.push("/")}
                        className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-red-500/20 transition-colors group"
                    >
                        <LogOut className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" />
                    </button>
                </header>

                {/* User Profile */}
                <div className="p-8 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-rose-600 rounded-full flex items-center justify-center text-3xl font-black shadow-2xl">
                            GU
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-black border-4 border-[#0a0705] rounded-full flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-orange-400" />
                        </div>
                    </div>
                    <div className="text-center md:text-left space-y-2">
                        <h2 className="text-2xl font-display font-black">Guest Traveler</h2>
                        <p className="text-white/40 text-sm font-medium">Chennai Explorer • Joined October 2025</p>
                        <div className="flex justify-center md:justify-start gap-4 pt-2">
                            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-white/60">Verified Guide</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-white/60">Safety Pro</span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                    {STATS.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 bg-white/5 border border-white/5 rounded-3xl text-center space-y-2"
                        >
                            <stat.icon className="w-5 h-5 mx-auto text-orange-500 opacity-50" />
                            <p className="text-xl font-black font-mono tracking-tighter">{stat.value}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Journey Log */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-white/10" />
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/40">Journey Log</h3>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {JOURNEY_LOG.map((log) => (
                            <motion.div
                                key={log.id}
                                whileHover={{ x: 10 }}
                                className="p-6 bg-white/5 border border-white/5 hover:border-white/10 rounded-3xl flex items-center justify-between group transition-all"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl">
                                        🏺
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-white group-hover:text-orange-400 transition-colors uppercase tracking-widest text-sm">{log.name}</h4>
                                        <p className="text-xs text-white/30">{log.date} • {log.emotion} Vibe</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => router.push("/certificate")}
                                    className="p-3 bg-white/5 rounded-xl text-white/20 group-hover:text-white transition-colors"
                                >
                                    <Award className="w-5 h-5" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <button
                    onClick={() => router.push("/discovery")}
                    className="w-full py-6 bg-white text-black rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center gap-3"
                >
                    New Odyssey <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
