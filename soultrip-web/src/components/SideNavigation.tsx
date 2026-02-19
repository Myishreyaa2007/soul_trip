"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X, Hotel, Shield, Heart, MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const EMERGENCY_LINKS = [
    { name: "The Leela Palace", icon: Hotel, type: "Hotel", color: "text-amber-400" },
    { name: "Marina Police", icon: Shield, type: "Police", color: "text-blue-400" },
    { name: "Apollo Hospital", icon: Heart, type: "Hospital", color: "text-red-400" },
];

export function SideNavigation() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className="fixed top-6 left-6 w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 z-[80] flex items-center justify-center"
            >
                <Menu className="w-6 h-6 text-white" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[90]"
                        />
                        <motion.div
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 left-0 bottom-0 w-80 bg-zinc-950 border-r border-white/10 z-[100] p-8 flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <div className="space-y-1">
                                    <h2 className="text-2xl font-display font-black text-white">Essentials</h2>
                                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Safe Haven Grid</p>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                                >
                                    <X className="w-5 h-5 text-white" />
                                </button>
                            </div>

                            <div className="flex-1 space-y-8">
                                <section className="space-y-4">
                                    <h3 className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">Nearby Safety</h3>
                                    <div className="space-y-3">
                                        {EMERGENCY_LINKS.map((link) => (
                                            <motion.button
                                                key={link.name}
                                                whileHover={{ x: 10 }}
                                                className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4 hover:bg-white/10 hover:border-white/20 transition-all text-left group"
                                            >
                                                <div className={cn("p-2 rounded-xl bg-white/5 group-hover:scale-110 transition-transform", link.color)}>
                                                    <link.icon className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold text-sm">{link.name}</p>
                                                    <p className="text-white/30 text-[10px] font-bold uppercase tracking-wider">{link.type}</p>
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>
                                </section>

                                <section className="space-y-4">
                                    <h3 className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">System</h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => router.push("/profile")}
                                            className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors text-center"
                                        >
                                            <Navigation className="w-5 h-5 text-white mx-auto mb-2 opacity-50" />
                                            <p className="text-[10px] font-bold text-white uppercase tracking-widest">Logs</p>
                                        </button>
                                        <button
                                            onClick={() => router.push("/discovery")}
                                            className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors text-center"
                                        >
                                            <MapPin className="w-5 h-5 text-white mx-auto mb-2 opacity-50" />
                                            <p className="text-[10px] font-bold text-white uppercase tracking-widest">Places</p>
                                        </button>
                                    </div>
                                </section>
                            </div>

                            <div className="mt-auto pt-8 border-t border-white/10 text-center">
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em]">SoulTrip • v1.0.4</p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
