"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useCallback, useRef } from "react";

export default function HoldTransition() {
    const router = useRouter();
    const [isExiting, setIsExiting] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleTapToContinue = useCallback(() => {
        if (isExiting) return;
        setIsExiting(true);
        setTimeout(() => {
            router.push("/auth");
        }, 1200);
    }, [router, isExiting]);

    return (
        <div 
            className="min-h-screen w-full bg-[#0a1520] relative overflow-hidden flex flex-col items-center justify-center"
            onClick={handleTapToContinue}
        >
            {/* CSS Keyframe Animations */}
            <style jsx>{`
                @keyframes gentlePulse {
                    0%, 100% { opacity: 0.6; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.05); }
                }
                @keyframes ringRotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes dotPulse {
                    0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(255,255,255,0.6); }
                    50% { transform: scale(1.2); box-shadow: 0 0 40px rgba(255,255,255,0.9); }
                }
                @keyframes textFade {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
            `}</style>

            {/* Live Video Background */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={isExiting
                    ? { scale: 1.5, opacity: 0, filter: "brightness(2) blur(20px)" }
                    : { scale: 1.05, opacity: 1 }
                }
                transition={{ duration: isExiting ? 1.2 : 1.5, ease: "easeOut" }}
                className="absolute inset-[-5%] z-0"
            >
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center center' }}
                >
                    <source src="/videos/boat_sailing.mp4" type="video/mp4" />
                </video>

                {/* Color grading overlay */}
                <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(180deg, rgba(80,120,160,0.1) 0%, transparent 30%, transparent 60%, rgba(0,50,70,0.15) 100%)',
                    }}
                />

                {/* Vignette */}
                <div className="absolute inset-0 bg-radial-[ellipse_85%_75%_at_center,_transparent_0%,_#0a1520_100%] pointer-events-none" />
            </motion.div>

            {/* UI Content */}
            <AnimatePresence>
                {!isExiting && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative z-10 flex flex-col items-center gap-12"
                    >
                        <div className="text-center space-y-5">
                            <div className="flex items-center justify-center gap-4 mb-3">
                                <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-white/40" />
                                <span className="text-white/40 text-[10px] tracking-[0.5em] uppercase font-bold">
                                    Peaceful Waters
                                </span>
                                <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-white/40" />
                            </div>

                            <h2 className="text-white text-6xl md:text-8xl font-display italic font-medium tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                                Drift Away
                            </h2>

                            <p className="text-cyan-100/60 text-sm tracking-[0.3em] uppercase font-light max-w-xs mx-auto">
                                Let the calm waters carry you
                            </p>
                        </div>

                        {/* Touch Button - CSS Animated */}
                        <div className="relative flex items-center justify-center w-32 h-32 cursor-pointer">
                            {/* Outer ring pulse */}
                            <div 
                                className="absolute inset-0 rounded-full border border-white/20"
                                style={{
                                    animation: 'gentlePulse 2.5s ease-in-out infinite',
                                    willChange: 'transform, opacity',
                                }}
                            />

                            {/* Rotating dashed ring */}
                            <svg 
                                className="absolute inset-0 w-full h-full"
                                style={{
                                    animation: 'ringRotate 25s linear infinite',
                                    willChange: 'transform',
                                }}
                            >
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="60"
                                    stroke="rgba(255,255,255,0.2)"
                                    strokeWidth="1"
                                    fill="transparent"
                                    strokeDasharray="8 6"
                                />
                            </svg>

                            {/* Center dot */}
                            <div 
                                className="w-5 h-5 rounded-full bg-white"
                                style={{
                                    animation: 'dotPulse 1.8s ease-in-out infinite',
                                    willChange: 'transform, box-shadow',
                                }}
                            />

                            {/* Touch text */}
                            <div 
                                className="absolute -bottom-14 whitespace-nowrap"
                                style={{
                                    animation: 'textFade 2.5s ease-in-out infinite',
                                    willChange: 'opacity',
                                }}
                            >
                                <p className="text-white text-[11px] tracking-[0.5em] font-medium uppercase">
                                    Touch to Continue
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Exit Flash */}
            {isExiting && (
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
