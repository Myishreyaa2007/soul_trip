"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, ShieldAlert, VolumeX, AlertTriangle, ShieldCheck, MapPin } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { cn } from "@/lib/utils";

export default function SOSPage() {
    const router = useRouter();
    const [status, setStatus] = useState<"idle" | "counting" | "sent">("idle");
    const [countdown, setCountdown] = useState(5);

    const startSOS = () => {
        setStatus("counting");
        setCountdown(5);
    };

    const cancelSOS = () => {
        setStatus("idle");
        setCountdown(5);
    };

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (status === "counting") {
            timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        setStatus("sent");
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [status]);

    return (
        <div className="min-h-screen bg-[#0a0705] flex flex-col items-center justify-between p-6 text-white relative overflow-hidden selection:bg-red-500/30">
            <JourneyBackground />

            {/* Danger Overlay */}
            <AnimatePresence>
                {status !== 'idle' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-red-950/20 backdrop-blur-sm pointer-events-none z-0"
                    />
                )}
            </AnimatePresence>

            <header className="w-full flex justify-between items-center z-10 relative">
                <div className="space-y-1">
                    <h1 className="text-2xl font-display font-black tracking-tighter flex items-center gap-2 text-red-500">
                        <AlertTriangle className="w-6 h-6 animate-pulse" />
                        Guardian Mode
                    </h1>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.4em]">Emergency System • Active</p>
                </div>
                <button
                    onClick={() => router.back()}
                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center w-full max-w-sm z-10 relative">
                <AnimatePresence mode="wait">
                    {status === "idle" && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="text-center space-y-12"
                        >
                            <div className="relative group">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={startSOS}
                                    className="w-64 h-64 rounded-full bg-red-600 border-[12px] border-white/5 flex items-center justify-center shadow-[0_0_80px_rgba(220,38,38,0.4)] relative z-10 group-active:translate-y-2 transition-all"
                                >
                                    <span className="text-6xl font-black tracking-tighter text-white">SOS</span>
                                </motion.button>
                                <div className="absolute inset-0 bg-red-600 rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity" />
                                <div className="absolute -inset-4 bg-red-600/10 rounded-full animate-ping" />
                            </div>
                            <div className="space-y-2">
                                <p className="text-xl font-display font-black uppercase tracking-[0.2em] text-white">Press & Hold</p>
                                <p className="text-white/40 text-sm font-medium">To trigger an immediate emergency respond</p>
                            </div>
                        </motion.div>
                    )}

                    {status === "counting" && (
                        <motion.div
                            key="countdown"
                            initial={{ opacity: 0, scale: 1.2 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="text-center space-y-12"
                        >
                            <div className="relative w-72 h-72 flex items-center justify-center">
                                <span className="text-[12rem] font-display font-black text-white leading-none tracking-tighter">
                                    {countdown}
                                </span>
                                <svg className="absolute inset-0 w-full h-full -rotate-90">
                                    <circle cx="144" cy="144" r="130" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="transparent" />
                                    <motion.circle
                                        cx="144" cy="144" r="130"
                                        stroke="#dc2626" strokeWidth="8" fill="transparent"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 1 }}
                                        animate={{ pathLength: 0 }}
                                        transition={{ duration: 5, ease: "linear" }}
                                    />
                                </svg>
                            </div>
                            <button
                                onClick={cancelSOS}
                                className="px-12 py-5 bg-white/5 border border-white/10 rounded-full font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-colors"
                            >
                                Cancel Alert
                            </button>
                        </motion.div>
                    )}

                    {status === "sent" && (
                        <motion.div
                            key="sent"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full space-y-8"
                        >
                            <div className="bg-zinc-900 border border-white/10 rounded-[3rem] p-10 space-y-8 relative overflow-hidden">
                                <div className="relative z-10 space-y-6 text-center">
                                    <div className="w-20 h-20 bg-emerald-500/20 rounded-3xl flex items-center justify-center mx-auto border border-emerald-500/20">
                                        <ShieldCheck className="w-10 h-10 text-emerald-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-3xl font-display font-black uppercase tracking-tighter">SOS Dispatched</h2>
                                        <p className="text-white/40 text-sm font-medium">Police and Medical units are tracking your live location.</p>
                                    </div>
                                </div>

                                <div className="space-y-2 relative z-10">
                                    {[
                                        { label: "Live location shared", icon: MapPin },
                                        { label: "Emergency contacts alerted", icon: Phone },
                                        { label: "Police precinct informed", icon: ShieldAlert },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl">
                                            <div className="p-2 bg-emerald-500 rounded-lg">
                                                <item.icon className="w-4 h-4 text-black" />
                                            </div>
                                            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] -mr-16 -mt-16" />
                            </div>

                            <button className="w-full py-6 bg-red-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-lg shadow-[0_20px_40px_rgba(220,38,38,0.2)] flex items-center justify-center gap-3 active:scale-95 transition-all">
                                <Phone className="w-6 h-6" /> Emergency Call
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <footer className="w-full z-10 text-center pb-4">
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em] flex items-center justify-center gap-2">
                    <VolumeX className="w-4 h-4" /> Triple-tap power for silent SOS
                </p>
            </footer>
        </div>
    );
}
