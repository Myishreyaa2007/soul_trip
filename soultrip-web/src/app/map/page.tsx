"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Navigation, MapPin, Clock, ArrowLeft, Phone, CheckCircle2, Fuel, AlertTriangle, Headphones } from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { JourneyLayout } from "@/components/JourneyLayout";
import { cn } from "@/lib/utils";
import { CHENNAI_PLACES, Place, Emotion } from "@/data/places";
import { GoogleMap } from "@/components/GoogleMap";
import { getCurrentLocation, getGoogleMapsDirectionsUrl } from "@/lib/api";

function MapContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get("id");
    const emotionParam = searchParams.get("emotion") as Emotion | null;
    const mode = searchParams.get("mode") || "day";
    
    // State for single place or multiple places
    const [place, setPlace] = useState<Place | null>(null);
    const [places, setPlaces] = useState<Place[]>([]);
    const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
    const isMultipleView = !!emotionParam && !id;
    
    useEffect(() => {
        if (id) {
            // Single place view - try sessionStorage first
            const stored = sessionStorage.getItem('selectedPlace');
            if (stored) {
                try {
                    const parsed = JSON.parse(stored);
                    if (parsed.id === id) {
                        setPlace(parsed);
                        setSelectedPlace(parsed);
                        return;
                    }
                } catch (e) {
                    // ignore
                }
            }
            // Fall back to static data
            const found = CHENNAI_PLACES.find(p => p.id === id);
            if (found) {
                setPlace(found);
                setSelectedPlace(found);
            }
        } else if (emotionParam) {
            // Multiple places view - get places stored in sessionStorage
            const stored = sessionStorage.getItem('discoveryPlaces');
            if (stored) {
                try {
                    const parsed = JSON.parse(stored) as Place[];
                    const filtered = parsed.filter(p => 
                        p.tags.includes(emotionParam) || emotionParam === 'healing'
                    );
                    setPlaces(filtered.length > 0 ? filtered : parsed);
                    if (filtered.length > 0) {
                        setSelectedPlace(filtered[0]);
                    } else if (parsed.length > 0) {
                        setSelectedPlace(parsed[0]);
                    }
                    return;
                } catch (e) {
                    // ignore
                }
            }
            // Fall back to static places filtered by emotion
            const filtered = CHENNAI_PLACES.filter(p => 
                p.tags.includes(emotionParam)
            );
            setPlaces(filtered.length > 0 ? filtered : CHENNAI_PLACES.slice(0, 5));
            if (filtered.length > 0) {
                setSelectedPlace(filtered[0]);
            }
        }
    }, [id, emotionParam]);

    const [isNavigating, setIsNavigating] = useState(false);
    const [progress, setProgress] = useState(0);
    const [eta, setEta] = useState(15);
    const [distance, setDistance] = useState(2.1);
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [useGoogleMaps] = useState(!!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);

    useEffect(() => {
        getCurrentLocation()
            .then(position => setUserLocation({ 
                lat: position.coords.latitude, 
                lng: position.coords.longitude 
            }))
            .catch(err => console.error("Failed to get location:", err));
    }, []);

    useEffect(() => {
        if (isNavigating) {
            const timer = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prev + 0.5;
                });
                setEta(prev => Math.max(0, prev - 0.1));
                setDistance(prev => Math.max(0, prev - 0.02));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isNavigating]);

    const openInGoogleMaps = () => {
        const currentPlace = selectedPlace || place;
        const lat = currentPlace?.location?.lat ?? 13.0827;
        const lng = currentPlace?.location?.lng ?? 80.2707;
        const url = getGoogleMapsDirectionsUrl(lat, lng, currentPlace?.name || 'Destination');
        window.open(url, '_blank');
    };

    // Safe location accessor - use selectedPlace or place, or default to Chennai center
    const currentPlace = selectedPlace || place;
    const placeLocation = currentPlace?.location || { lat: 13.0827, lng: 80.2707 };
    
    // Calculate map center for multiple places
    const mapCenter = isMultipleView && places.length > 0
        ? {
            lat: places.reduce((sum, p) => sum + (p.location?.lat || 13.0827), 0) / places.length,
            lng: places.reduce((sum, p) => sum + (p.location?.lng || 80.2707), 0) / places.length
        }
        : placeLocation;
    
    // Create markers for all places in multi-view
    const markers = isMultipleView 
        ? places.map(p => ({
            position: p.location || { lat: 13.0827, lng: 80.2707 },
            title: p.name,
        }))
        : currentPlace ? [{
            position: placeLocation,
            title: currentPlace.name,
        }] : [];

    return (
        <JourneyLayout>
            <div className="relative h-screen w-full bg-[#0a0705] overflow-hidden text-white">
                {/* Google Maps or Simulated Map */}
                {useGoogleMaps ? (
                    <GoogleMap
                        center={mapCenter}
                        zoom={isMultipleView ? 12 : 15}
                        markers={markers}
                        routeDestination={isNavigating && currentPlace ? placeLocation : undefined}
                        showUserLocation={true}
                        className="absolute inset-0"
                    />
                ) : (
                    <>
                        <JourneyBackground />
                        {/* Simulated Map Grid */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />
                            <div className="absolute inset-0" style={{
                                backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                                backgroundSize: '40px 40px'
                            }} />
                        </div>

                        {/* Navigation Visualizer */}
                        <div className="absolute inset-0 flex items-center justify-center p-12 pointer-events-none">
                            <div className="relative w-full max-w-lg aspect-square">
                                {/* Animated Route Line */}
                                <svg className="absolute inset-0 w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]" viewBox="0 0 100 100">
                                    <motion.path
                                        d="M 20 80 Q 50 20 80 40"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.05)"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                    <motion.path
                                        d="M 20 80 Q 50 20 80 40"
                                        fill="none"
                                        stroke="url(#gradient)"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        strokeDasharray="100"
                                        strokeDashoffset={100 - progress}
                                        transition={{ duration: 1 }}
                                    />
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#f97316" />
                                            <stop offset="100%" stopColor="#fb923c" />
                                        </linearGradient>
                                    </defs>
                                </svg>

                                {/* Destination Pin */}
                                <motion.div
                                    style={{ left: '80%', top: '40%' }}
                                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                                >
                                    <div className="bg-orange-500 p-4 rounded-full shadow-[0_0_30px_rgba(249,115,22,0.5)] border-4 border-white/20 animate-bounce">
                                        <MapPin className="w-8 h-8 text-white fill-white" />
                                    </div>
                                </motion.div>

                                {/* Current Position Marker */}
                                <motion.div
                                    className="absolute pointer-events-auto"
                                    animate={{
                                        left: `${20 + (progress * 0.6)}%`,
                                        top: `${80 - (progress * 0.4)}%`,
                                    }}
                                >
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-orange-500/20">
                                        <Navigation className="w-6 h-6 text-orange-500 fill-orange-500 rotate-45" />
                                    </div>
                                    <div className="absolute inset-0 rounded-full bg-orange-500/20 animate-ping" />
                                </motion.div>
                            </div>
                        </div>
                    </>
                )}

                {/* Top Overlay */}
                <div className="absolute top-0 left-0 right-0 p-8 z-20 flex justify-between items-start pointer-events-none">
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => router.back()}
                        className="p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl pointer-events-auto hover:bg-white/10 transition-colors"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </motion.button>

                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-emerald-500/10 backdrop-blur-3xl border border-emerald-500/20 px-6 py-3 rounded-2xl flex items-center gap-3 pointer-events-auto"
                    >
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Safe Route Active</span>
                    </motion.div>
                </div>

                {/* Bottom Stats Card */}
                <div className="absolute bottom-10 left-6 right-6 z-20 flex flex-col items-center gap-6">
                    {/* Places List for Multi-View */}
                    {isMultipleView && places.length > 0 && (
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="w-full max-w-md bg-zinc-900/80 backdrop-blur-3xl border border-white/10 rounded-2xl p-4 shadow-2xl max-h-40 overflow-y-auto"
                        >
                            <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em] mb-3">
                                {places.length} Places Found
                            </p>
                            <div className="space-y-2">
                                {places.map((p) => (
                                    <button
                                        key={p.id}
                                        onClick={() => setSelectedPlace(p)}
                                        className={cn(
                                            "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                                            selectedPlace?.id === p.id 
                                                ? "bg-orange-500/20 border border-orange-500/30" 
                                                : "bg-white/5 border border-white/10 hover:bg-white/10"
                                        )}
                                    >
                                        <MapPin className={cn(
                                            "w-4 h-4",
                                            selectedPlace?.id === p.id ? "text-orange-500" : "text-white/40"
                                        )} />
                                        <div className="text-left flex-1">
                                            <p className="text-sm font-bold text-white truncate">{p.name}</p>
                                            <p className="text-[10px] text-white/40 truncate">
                                                {p.location?.address?.split(',')[0] || 'Chennai'}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                    
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="w-full max-w-md bg-zinc-900/80 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 shadow-2xl space-y-6"
                    >
                        <div className="flex justify-between items-end">
                            <div className="space-y-1">
                                <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">
                                    {isMultipleView ? "Selected Place" : "Destination"}
                                </p>
                                <h3 className="text-2xl font-display font-black text-white">
                                    {currentPlace?.name || "Select a place"}
                                </h3>
                                <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase">
                                    <MapPin className="w-3.5 h-4 text-orange-500" />
                                    {(currentPlace?.location?.address || "Chennai").split(',')[0]}
                                </div>
                            </div>
                            <div className="text-right space-y-1">
                                <p className="text-orange-500 text-3xl font-black font-mono tracking-tighter">
                                    {distance.toFixed(1)} <span className="text-sm">KM</span>
                                </p>
                                <div className="flex items-center justify-end gap-1.5 text-white/40 text-xs font-bold">
                                    <Clock className="w-3.5 h-4" />
                                    {Math.ceil(eta)} MIN
                                </div>
                            </div>
                        </div>

                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-orange-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {!isNavigating ? (
                                <>
                                    <button
                                        onClick={() => setIsNavigating(true)}
                                        className="col-span-1 py-5 bg-white text-black rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-orange-500 hover:text-white transition-all shadow-[0_10px_20px_rgba(0,0,0,0.2)]"
                                    >
                                        Start Preview
                                    </button>
                                    <button
                                        onClick={openInGoogleMaps}
                                        className="col-span-1 py-5 bg-orange-500 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-all shadow-[0_10px_20px_rgba(249,115,22,0.2)] flex items-center justify-center gap-2"
                                    >
                                        <Navigation className="w-4 h-4" />
                                        Navigate
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => setIsNavigating(false)}
                                        className="py-5 bg-white/5 border border-white/10 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-colors"
                                    >
                                        End Trip
                                    </button>
                                    <button
                                        onClick={() => router.push(`/completion?mode=${mode}`)}
                                        className="py-5 bg-orange-500 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-colors shadow-[0_10px_20px_rgba(249,115,22,0.2)] flex items-center justify-center gap-2"
                                    >
                                        Arrived Safely <CheckCircle2 className="w-4 h-4" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-3 gap-3 pt-2">
                            <button
                                onClick={() => router.push('/sos')}
                                className="py-3 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center justify-center gap-2 text-red-400 hover:bg-red-500 hover:text-white transition-all"
                            >
                                <AlertTriangle className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">SOS</span>
                            </button>
                            <button
                                className="py-3 bg-purple-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center gap-2 text-purple-400 hover:bg-purple-500 hover:text-white transition-all"
                            >
                                <Headphones className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">Audio</span>
                            </button>
                            <button
                                onClick={() => router.push(`/petrol?place=${id}&mode=${mode}`)}
                                className="py-3 bg-amber-500/20 border border-amber-500/30 rounded-xl flex items-center justify-center gap-2 text-amber-400 hover:bg-amber-500 hover:text-black transition-all"
                            >
                                <Fuel className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">Fuel</span>
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Info Tooltip */}
                <div className="absolute right-6 top-32 z-20 space-y-4">
                    {[
                        { icon: Phone, label: "Precinct 4", color: "text-blue-400" },
                        { icon: Shield, label: "Active", color: "text-emerald-400" },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0, x: 20 }}
                            animate={{ scale: 1, x: 0 }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center group relative cursor-pointer hover:bg-zinc-800 transition-colors"
                        >
                            <item.icon className={cn("w-5 h-5", item.color)} />
                            <div className="absolute right-full mr-4 px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                <p className="text-[10px] font-black uppercase tracking-widest text-white">{item.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </JourneyLayout>
    );
}

export default function MapPage() {
    return (
        <Suspense fallback={null}>
            <MapContent />
        </Suspense>
    );
}
