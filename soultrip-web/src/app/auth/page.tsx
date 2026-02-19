"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GlassButton } from "@/components/ui/GlassButton";
import { MapPin, Bell, ShieldCheck, User, ArrowRight } from "lucide-react";

export default function AuthPage() {
    const router = useRouter();
    const [showPermissions, setShowPermissions] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isEntering, setIsEntering] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleGuestAccess = useCallback(() => {
        setShowPermissions(true);
    }, []);

    const handlePermissionsGranted = useCallback(() => {
        setIsEntering(true);
        setTimeout(() => {
            router.push("/emotion");
        }, 1200);
    }, [router]);

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#0a050f] relative overflow-hidden text-white">
            {/* CSS Animations */}
            <style jsx>{`
                @keyframes pulseGlow {
                    0%, 100% { opacity: 0.4; }
                    50% { opacity: 0.6; }
                }
                @keyframes gradientShift {
                    0%, 100% { opacity: 0.3; transform: translateY(0); }
                    50% { opacity: 0.5; transform: translateY(-2%); }
                }
            `}</style>

            {/* Video Background */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{
                    scale: isEntering ? 1.5 : (isLoaded ? 1.02 : 1.1),
                    opacity: isEntering ? 0 : (isLoaded ? 1 : 0),
                    filter: isEntering ? "blur(20px) brightness(1.5)" : "blur(0px)"
                }}
                transition={{ duration: isEntering ? 1.2 : 1.5, ease: "easeOut" }}
                className="absolute inset-[-5%] z-0"
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ opacity: 0.7 }}
                >
                    <source src="/videos/auth_background.mp4" type="video/mp4" />
                </video>

                {/* Simple gradient overlay */}
                <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(180deg, rgba(80,50,120,0.3) 0%, transparent 40%, transparent 60%, rgba(10,5,15,0.8) 100%)',
                        animation: 'pulseGlow 8s ease-in-out infinite',
                    }}
                />

                {/* Vignette */}
                <div className="absolute inset-0 bg-radial-[ellipse_80%_70%_at_center,_transparent_0%,_#0a050f_100%] pointer-events-none" />
            </motion.div>

            {/* Simple Aurora Effect - CSS only */}
            <div 
                className="absolute inset-0 pointer-events-none z-[1] opacity-20"
                style={{
                    background: 'linear-gradient(to top, transparent 50%, rgba(120,80,200,0.1) 100%)',
                    animation: 'gradientShift 15s ease-in-out infinite',
                }}
            />

            {/* Content */}
            <AnimatePresence mode="wait">
                {!showPermissions ? (
                    <motion.div
                        key="auth-options"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isEntering 
                            ? { opacity: 0, scale: 0.9, filter: "blur(10px)" } 
                            : (isLoaded ? { opacity: 1, y: 0 } : {})
                        }
                        exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                        transition={{ duration: 0.6 }}
                        className="w-full max-w-md text-center space-y-8 z-10"
                    >
                        <div className="space-y-3">
                            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                Hello Traveler
                            </h2>
                            <p className="text-white/60 text-lg font-light tracking-[0.2em] uppercase italic">
                                Begin your journey
                            </p>
                        </div>

                        <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 space-y-6">
                            <div className="space-y-4">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full bg-white/5 rounded-2xl border border-white/10 px-5 py-4 outline-none text-white placeholder:text-white/30 focus:border-purple-500/50 focus:bg-white/10 transition-all"
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="w-full bg-white/5 rounded-2xl border border-white/10 px-5 py-4 outline-none text-white placeholder:text-white/30 focus:border-purple-500/50 focus:bg-white/10 transition-all"
                                />
                            </div>

                            <GlassButton className="w-full py-4 text-lg font-semibold">
                                <User className="w-5 h-5 mr-2" />
                                Sign In
                            </GlassButton>

                            <div className="flex items-center gap-4">
                                <div className="flex-1 h-px bg-white/10" />
                                <span className="text-white/30 text-xs uppercase tracking-widest">or</span>
                                <div className="flex-1 h-px bg-white/10" />
                            </div>

                            <button
                                onClick={handleGuestAccess}
                                className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white/80 font-medium hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2"
                            >
                                Continue as Guest
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="permissions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isEntering 
                            ? { opacity: 0, scale: 0.9, filter: "blur(10px)" } 
                            : { opacity: 1, y: 0 }
                        }
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.6 }}
                        className="w-full max-w-md text-center space-y-8 z-10"
                    >
                        <div className="space-y-3">
                            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight">
                                Enable Permissions
                            </h2>
                            <p className="text-white/60 text-sm tracking-wide">
                                For the best experience, we need a few permissions
                            </p>
                        </div>

                        <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 space-y-4">
                            {[
                                { icon: MapPin, label: "Location", desc: "Find places near you" },
                                { icon: Bell, label: "Notifications", desc: "Stay updated" },
                                { icon: ShieldCheck, label: "Health Data", desc: "Personalized insights" }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
                                >
                                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                                        <item.icon className="w-5 h-5 text-purple-300" />
                                    </div>
                                    <div className="text-left flex-1">
                                        <p className="font-semibold">{item.label}</p>
                                        <p className="text-white/50 text-sm">{item.desc}</p>
                                    </div>
                                    <div className="w-12 h-7 rounded-full bg-purple-500/30 relative">
                                        <div className="absolute right-1 top-1 w-5 h-5 rounded-full bg-purple-400" />
                                    </div>
                                </div>
                            ))}

                            <GlassButton
                                onClick={handlePermissionsGranted}
                                className="w-full py-4 mt-4 text-lg font-semibold"
                            >
                                Continue
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </GlassButton>

                            <button
                                onClick={handlePermissionsGranted}
                                className="text-white/40 text-sm hover:text-white/60 transition-colors"
                            >
                                Skip for now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Exit Flash */}
            {isEntering && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.9 }}
                    className="absolute inset-0 bg-white z-50 pointer-events-none"
                />
            )}
        </div>
    );
}
