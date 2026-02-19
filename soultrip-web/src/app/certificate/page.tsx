"use client";

import { Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Share2, Download, Home, User, ShieldCheck, Award, Sparkles, MapPin } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { cn } from "@/lib/utils";

function CertificateContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const feeling = searchParams.get("feeling") || "Amazed";
    const mode = searchParams.get("mode") || "day";
    const safetyRating = parseInt(searchParams.get("safety") || "5");

    return (
        <div className="min-h-screen bg-[#0a0705] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
            <JourneyBackground />

            <div className="relative z-10 w-full max-w-2xl space-y-10">
                <header className="text-center space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-500/10 rounded-full border border-orange-500/20 text-[10px] font-black uppercase tracking-[0.3em] text-orange-500"
                    >
                        <Award className="w-3 h-3" />
                        Achievement Unlocked
                    </motion.div>
                    <h1 className="text-4xl font-display font-black tracking-tight">Your Soul Certificate</h1>
                </header>

                {/* Certificate Card */}
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", damping: 20 }}
                    className="relative aspect-[3/4] md:aspect-[4/3] bg-zinc-900 border border-white/10 p-12 rounded-[3rem] shadow-2xl overflow-hidden group"
                >
                    {/* Decorative Patterns */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none">
                        <div className="absolute inset-0" style={{
                            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                            backgroundSize: '24px 24px'
                        }} />
                    </div>

                    {/* Border Frame */}
                    <div className="absolute inset-6 border border-white/5 rounded-[2.5rem] pointer-events-none" />

                    <div className="relative h-full flex flex-col items-center justify-between text-center">
                        <div className="space-y-4">
                            <div className="w-20 h-20 bg-white/5 rounded-full mx-auto flex items-center justify-center border border-white/10">
                                <ShieldCheck className="w-10 h-10 text-orange-500" />
                            </div>
                            <div className="space-y-1">
                                <h2 className="text-3xl font-display font-black uppercase tracking-tighter">SoulTrip Verified</h2>
                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em]">Official Journey Records</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">This certifies that your spirit felt</p>
                                <p className="text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400 leading-tight">
                                    {feeling}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-12 text-left">
                                <div className="space-y-1">
                                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">Safety Integrity</p>
                                    <p className="text-xl font-black text-white">{safetyRating}.0 / 5.0</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">Journey Vibe</p>
                                    <p className="text-xl font-black text-white capitalize">{mode} Mode</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full flex justify-between items-end pt-8 border-t border-white/5">
                            <div className="text-left">
                                <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">Date Issued</p>
                                <p className="text-sm font-mono text-white/60">{new Date().toLocaleDateString()}</p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl">
                                <div className="w-10 h-10 border-2 border-dashed border-white/10 rounded-lg flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-white/20" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Corner Ornaments */}
                    <div className="absolute top-0 left-0 w-24 h-24 bg-orange-500/10 blur-[50px] -ml-12 -mt-12" />
                    <div className="absolute bottom-0 right-0 w-24 h-24 bg-rose-500/10 blur-[50px] -mr-12 -mb-12" />
                </motion.div>

                {/* Actions */}
                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-3 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all font-bold uppercase tracking-widest text-xs">
                            <Share2 className="w-4 h-4" /> Share Odyssey
                        </button>
                        <button className="flex items-center justify-center gap-3 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all font-bold uppercase tracking-widest text-xs">
                            <Download className="w-4 h-4" /> Export PDF
                        </button>
                    </div>
                    <button
                        onClick={() => router.push("/profile")}
                        className="w-full py-6 bg-white text-black rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center gap-3"
                    >
                        View Journey Log <User className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function CertificatePage() {
    return (
        <Suspense fallback={null}>
            <CertificateContent />
        </Suspense>
    );
}
