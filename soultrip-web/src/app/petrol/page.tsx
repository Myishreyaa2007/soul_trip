"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Fuel, MapPin, Phone, Clock, ArrowLeft, ArrowRight, 
    Navigation, CreditCard, Droplets, Wind, Coffee, Shield,
    CheckCircle2, Loader2, RefreshCw
} from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { searchPetrolStations, PetrolStation, getCurrentLocation } from "@/lib/api";


const SERVICE_ICONS: Record<string, any> = {
    "Fuel": Fuel,
    "Air": Wind,
    "Restroom": CheckCircle2,
    "Water": Droplets,
    "ATM": CreditCard,
    "Snacks": Coffee,
    "Oil Change": Droplets,
    "CNG": Fuel,
    "Cafe": Coffee,
    "Premium Fuel": Fuel,
    "Car Wash": Droplets,
    "Convenience Store": Coffee
};

function formatDistance(meters: number): string {
    if (meters >= 1000) {
        return `${(meters / 1000).toFixed(1)}km`;
    }
    return `${Math.round(meters)}m`;
}

function PetrolStationCard({ station, onNavigate }: { station: PetrolStation, onNavigate: () => void }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/5 hover:border-white/20 transition-all overflow-hidden"
        >
            <div 
                className="p-6 cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                        {/* Brand Icon */}
                        <div 
                            className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${station.brandColor}20` }}
                        >
                            <Fuel 
                                className="w-8 h-8" 
                                style={{ color: station.brandColor }}
                            />
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-xl font-display font-bold text-white">{station.name}</h3>
                            
                            <div className="flex items-center gap-4 text-xs text-white/40">
                                <span className="flex items-center gap-1.5">
                                    <MapPin className="w-3 h-3" />
                                    {formatDistance(station.distance)}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="w-3 h-3" />
                                    {station.timing || (station.openNow ? "Open Now" : "Closed")}
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5 text-xs text-white/30">
                                <Phone className="w-3 h-3" />
                                {station.phoneNumber || "Not available"}
                            </div>
                        </div>
                    </div>

                    {/* Fuel Icon */}
                    <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform"
                        style={{ 
                            backgroundColor: `${station.brandColor}10`,
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
                        }}
                    >
                        <ArrowRight 
                            className="w-5 h-5 rotate-90" 
                            style={{ color: station.brandColor }}
                        />
                    </div>
                </div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-6 space-y-4">
                            {/* Services */}
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Available Services</p>
                                <div className="flex flex-wrap gap-2">
                                    {station.services.map((service) => {
                                        const Icon = SERVICE_ICONS[service] || CheckCircle2;
                                        return (
                                            <span 
                                                key={service}
                                                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-full text-xs font-medium text-white/60 border border-white/5"
                                            >
                                                <Icon className="w-3 h-3" />
                                                {service}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Navigate Button */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onNavigate();
                                }}
                                className="w-full py-4 bg-white/5 hover:bg-white border border-white/10 hover:border-white rounded-2xl font-bold text-xs uppercase tracking-widest transition-all group/btn flex items-center justify-center gap-2 hover:text-black"
                            >
                                <Navigation className="w-4 h-4" />
                                Navigate to Station
                                <ArrowRight className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function PetrolContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get("mode") || "day";

    const [stations, setStations] = useState<PetrolStation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchStations() {
            setLoading(true);
            setError(null);
            try {
                const position = await getCurrentLocation();
                const data = await searchPetrolStations(position.coords.latitude, position.coords.longitude, 5000);
                setStations(data);
            } catch (err) {
                console.error("Failed to fetch petrol stations:", err);
                setError("Unable to load nearby petrol stations. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        fetchStations();
    }, []);

    const handleNavigate = (station: PetrolStation) => {
        // Open Google Maps with the station location
        const url = `https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`;
        window.open(url, '_blank');
    };

    const handleContinue = () => {
        router.push(`/completion?mode=${mode}`);
    };

    const handleRetry = () => {
        setLoading(true);
        setError(null);
        getCurrentLocation()
            .then(position => searchPetrolStations(position.coords.latitude, position.coords.longitude, 5000))
            .then(data => setStations(data))
            .catch(() => setError("Unable to load nearby petrol stations. Please try again."))
            .finally(() => setLoading(false));
    };

    return (
        <div className="min-h-screen py-20 px-6 bg-[#0a0705] text-white relative overflow-hidden selection:bg-orange-500/30">
            <JourneyBackground />

            <div className="relative z-10 w-full max-w-4xl mx-auto space-y-12">
                {/* Header */}
                <header className="space-y-6">
                    <motion.button
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        onClick={() => router.back()}
                        className="group flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 text-xs font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                    >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back
                    </motion.button>

                    <div className="space-y-4">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-bold uppercase tracking-[0.4em] text-white/50"
                        >
                            <Fuel className="w-3 h-3 text-orange-500" />
                            Fuel Stations Nearby
                        </motion.div>

                        <motion.h1 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-display font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30"
                        >
                            Fuel Up
                        </motion.h1>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/40 text-lg max-w-xl"
                        >
                            Verified petrol bunks along your journey route
                        </motion.p>
                    </div>
                </header>

                {/* Info Banner */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-orange-500/10 backdrop-blur-3xl border border-orange-500/20 rounded-3xl p-6 flex items-center gap-4"
                >
                    <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center shrink-0">
                        <Shield className="w-7 h-7 text-orange-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-orange-400 text-lg">Verified Stations</h3>
                        <p className="text-white/50 text-sm">All stations are verified for quality and safety. 24/7 stations available for night journeys.</p>
                    </div>
                </motion.div>

                {/* Stations List */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-4"
                >
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
                            <p className="text-white/40 text-sm">Finding nearby petrol stations...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <p className="text-red-400 text-sm">{error}</p>
                            <button
                                onClick={handleRetry}
                                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-all"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Retry
                            </button>
                        </div>
                    ) : stations.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Fuel className="w-12 h-12 text-white/20" />
                            <p className="text-white/40 text-sm">No petrol stations found nearby.</p>
                        </div>
                    ) : (
                        stations.map((station, index) => (
                            <motion.div
                                key={station.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                            >
                                <PetrolStationCard 
                                    station={station} 
                                    onNavigate={() => handleNavigate(station)} 
                                />
                            </motion.div>
                        ))
                    )}
                </motion.div>

                {/* Continue Button */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="pt-8"
                >
                    <button
                        onClick={handleContinue}
                        className="w-full py-6 bg-white text-black font-black text-sm uppercase tracking-[0.3em] rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center gap-4 group"
                    >
                        Complete Experience
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
}

export default function PetrolPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a0705] flex items-center justify-center font-bold text-white/10 uppercase tracking-[0.5em]">Finding Stations...</div>}>
            <PetrolContent />
        </Suspense>
    );
}
