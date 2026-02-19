"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle, Phone, Heart, Shield, X, MapPin } from "lucide-react";

export function PersistentSOS() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSOS = () => {
        setIsSent(true);
        // Simulate alert sequence
        setTimeout(() => {
            setIsOpen(false);
            setIsSent(false);
            router.push("/sos");
        }, 3000);
    };

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-red-600 shadow-[0_0_30px_rgba(220,38,38,0.5)] z-[100] flex items-center justify-center border-4 border-white/20 group"
            >
                <div className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-20" />
                <span className="text-white font-black text-xs tracking-tighter uppercase group-hover:scale-110 transition-transform">SOS</span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[110] flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-zinc-900 border border-white/10 rounded-[3rem] p-8 max-w-sm w-full space-y-8 relative overflow-hidden"
                        >
                            {!isSent ? (
                                <>
                                    <div className="text-center space-y-2">
                                        <div className="w-20 h-20 bg-red-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                            <AlertCircle className="w-10 h-10 text-red-500 animate-pulse" />
                                        </div>
                                        <h2 className="text-3xl font-display font-black text-white">Emergency</h2>
                                        <p className="text-white/40 text-sm">Triggering SOS will alert authorities and share your live location.</p>
                                    </div>

                                    <div className="space-y-4">
                                        <button
                                            onClick={handleSOS}
                                            className="w-full py-6 bg-red-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-lg shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:bg-red-500 transition-colors"
                                        >
                                            Confirm SOS
                                        </button>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="w-full py-4 text-white/40 font-bold uppercase tracking-widest text-xs hover:text-white transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center space-y-6 py-10">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto"
                                    >
                                        <Shield className="w-12 h-12 text-emerald-500" />
                                    </motion.div>
                                    <div className="space-y-2">
                                        <h2 className="text-2xl font-black text-white">Alerts Sent</h2>
                                        <p className="text-white/40 text-sm">Police & Medical units informed.<br />Location sharing active.</p>
                                    </div>
                                    <div className="flex justify-center gap-2">
                                        {[0, 1, 2].map((i) => (
                                            <motion.div
                                                key={i}
                                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                                className="w-2 h-2 bg-emerald-500 rounded-full"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Decorative background elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[60px] -mr-16 -mt-16" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/10 blur-[60px] -ml-16 -mb-16" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
