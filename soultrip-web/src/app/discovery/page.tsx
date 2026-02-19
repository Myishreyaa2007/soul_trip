"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
    CHENNAI_PLACES, 
    Place,
    TripMode, 
    Emotion, 
    getTimePeriod,
    getMoodGreeting,
    getPlaceDescription,
    getPlaceImage,
    getPlaceFeatures 
} from "@/data/places";
import { Star, MapPin, Sparkles, Sun, Moon, Sunrise, Sunset, Loader2, RefreshCw, Wifi, WifiOff, Clock, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { JourneyBackground } from "@/components/JourneyBackground";
import { searchPlaces, Place as APIPlace } from "@/lib/api";

// Image collections by category for variety
const IMAGES = {
    spiritual: [
        'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1591018653367-3c8a596a8afc?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1609619385002-f40f1df9b7eb?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1623682242816-e686ecdd6c84?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&q=80&w=800',
    ],
    calm: [
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1476673160081-cf065607f449?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800',
    ],
    healing: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1510797215324-95aa89f43c33?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1465188162913-8fb5709d6d57?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    ],
    joyful: [
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800',
    ],
    adventure: [
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800',
    ],
    solo: [
        'https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    ],
    beach: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1520942702018-0862200e6873?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&q=80&w=800',
    ],
    default: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&q=80&w=800',
    ]
};

// Simple hash function to get consistent image for same place name
function hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash);
}

// Get image based on emotion and place name (deterministic)
function getImageForPlace(name: string, emotion: Emotion, types: string[] = []): string {
    const nameLower = name.toLowerCase();
    
    // Check for beach in name or types
    if (nameLower.includes('beach') || nameLower.includes('marina') || types.some(t => t.includes('beach'))) {
        const hash = hashString(name);
        return IMAGES.beach[hash % IMAGES.beach.length];
    }
    
    // Use emotion-based images with variety
    const emotionImages = IMAGES[emotion] || IMAGES.default;
    const hash = hashString(name);
    return emotionImages[hash % emotionImages.length];
}

// Convert API place to local Place format
function convertAPIPlace(apiPlace: APIPlace, emotion: Emotion): Place {
    const image = apiPlace.image || getImageForPlace(apiPlace.name, emotion, apiPlace.types || []);
    return {
        id: apiPlace.id || apiPlace.placeId,
        name: apiPlace.name,
        description: apiPlace.description || `A wonderful ${emotion} destination in Chennai`,
        image: image,
        location: {
            lat: apiPlace.latitude,
            lng: apiPlace.longitude,
            address: apiPlace.address || 'Chennai, Tamil Nadu',
        },
        tags: (apiPlace.tags as Emotion[]) || [emotion],
        modes: (apiPlace.modes as TripMode[]) || ['day', 'night'],
        rating: apiPlace.rating || 4.0,
        safetyLevel: (apiPlace.safetyLevel as 'high' | 'moderate' | 'caution') || 'moderate',
        bestTime: apiPlace.bestTime || 'Anytime',
        features: apiPlace.features || [],
        nearby: { hospitals: 1, police: 0.5, petrol: 1.5 }
    };
}

function getDefaultImage(types: string[]): string {
    if (types.some(t => t.includes('beach'))) return IMAGES.beach[0];
    if (types.some(t => t.includes('temple') || t.includes('worship'))) return IMAGES.spiritual[0];
    if (types.some(t => t.includes('park') || t.includes('garden'))) return IMAGES.calm[0];
    if (types.some(t => t.includes('museum'))) return IMAGES.solo[0];
    return IMAGES.default[0];
}

function getPlaceholderImage(name: string, tags: Emotion[]): string {
    const emotion = tags[0] || 'calm';
    return getImageForPlace(name, emotion);
}

function DiscoveryContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const emotion = (searchParams.get("emotion") as Emotion) || "calm";
    const mode = (searchParams.get("mode") as TripMode) || "day";
    const [filter, setFilter] = useState<"all" | "places" | "hotels">("all");
    const [isMounted, setIsMounted] = useState(false);
    const [currentTime, setCurrentTime] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
    const [places, setPlaces] = useState<Place[]>([]);
    const [loading, setLoading] = useState(true);
    const [isLiveData, setIsLiveData] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Get local filtered places
    const getLocalPlaces = () => {
        return CHENNAI_PLACES.filter((place) => {
            const emotionMatch = place.tags?.includes(emotion);
            if (!emotionMatch) return false;
            const modeMatch = !place.modes || place.modes.length === 0 || place.modes.includes(mode);
            return modeMatch;
        }).sort((a, b) => b.rating - a.rating);
    };

    useEffect(() => {
        setIsMounted(true);
        setCurrentTime(getTimePeriod());
        
        // Update time every minute
        const timeInterval = setInterval(() => {
            setCurrentTime(getTimePeriod());
        }, 60000);
        
        return () => clearInterval(timeInterval);
    }, []);

    // Fetch places from API or use local data
    useEffect(() => {
        async function fetchPlaces() {
            setLoading(true);
            setError(null);
            
            // Fetch real-time data from backend (Overpass API)
            try {
                // Get user location or use Chennai default
                let lat = 13.0827;
                let lng = 80.2707;
                
                try {
                    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3000 });
                    });
                    lat = position.coords.latitude;
                    lng = position.coords.longitude;
                } catch {
                    // Use default Chennai center
                }
                
                // Fetch from backend - uses Overpass API for real Chennai places
                const apiPlaces = await searchPlaces(emotion, mode, lat, lng, 15000); // 15km radius for more places
                
                if (apiPlaces && apiPlaces.length > 0) {
                    // Convert API places to local format
                    const convertedPlaces = apiPlaces.map(p => convertAPIPlace(p, emotion));
                    const sortedPlaces = [...convertedPlaces].sort((a, b) => b.rating - a.rating);
                    setPlaces(sortedPlaces);
                    setIsLiveData(true);
                    console.log(`Fetched ${apiPlaces.length} real-time places from Overpass API`);
                } else {
                    // Fallback to local data only if API returns nothing
                    console.warn("No places from API, falling back to local data");
                    setPlaces(getLocalPlaces());
                    setIsLiveData(false);
                }
            } catch (err) {
                console.warn("Backend API unavailable, using local data:", err);
                // Fallback to local data
                setPlaces(getLocalPlaces());
                setIsLiveData(false);
            } finally {
                setLoading(false);
            }
        }
        
        fetchPlaces();
    }, [emotion, mode]);

    const handleRefresh = () => {
        setLoading(true);
        setIsLiveData(false);
        
        // Fetch fresh data from Overpass API via backend
        searchPlaces(emotion, mode, 13.0827, 80.2707, 15000)
            .then(apiPlaces => {
                if (apiPlaces?.length > 0) {
                    const convertedPlaces = apiPlaces.map(p => convertAPIPlace(p, emotion));
                    const sortedPlaces = [...convertedPlaces].sort((a, b) => b.rating - a.rating);
                    setPlaces(sortedPlaces);
                    setIsLiveData(true);
                } else {
                    setPlaces(getLocalPlaces());
                    setIsLiveData(false);
                }
            })
            .catch(() => {
                setPlaces(getLocalPlaces());
                setIsLiveData(false);
            })
            .finally(() => setLoading(false));
    };

    if (!isMounted) return null;

    return (
        <div className="min-h-screen py-20 px-6 bg-[#0a0705] flex flex-col items-center relative overflow-hidden text-white selection:bg-orange-500/30">
            <JourneyBackground />

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
                <header className="w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-10 mb-20 text-center md:text-left">
                    <div className="space-y-6">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-bold uppercase tracking-[0.4em] text-white/50"
                        >
                            <Sparkles className="w-3 h-3 text-orange-500" />
                            Navigation • Step 03
                        </motion.div>

                        <div className="space-y-4">
                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-7xl font-display font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30 leading-tight capitalize"
                            >
                                Your {emotion} Path
                            </motion.h1>
                            {/* Mood-based greeting */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.15 }}
                                className="text-white/40 text-lg font-light italic"
                            >
                                {getMoodGreeting(emotion)}
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="flex flex-wrap items-center gap-3"
                            >
                                {/* Current time indicator */}
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/5 text-white/50 border border-white/10">
                                    {currentTime === 'morning' && <Sunrise className="w-3 h-3 text-amber-400" />}
                                    {currentTime === 'afternoon' && <Sun className="w-3 h-3 text-yellow-400" />}
                                    {currentTime === 'evening' && <Sunset className="w-3 h-3 text-orange-400" />}
                                    {currentTime === 'night' && <Moon className="w-3 h-3 text-indigo-400" />}
                                    {currentTime}
                                </div>
                                <div className={cn(
                                    "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider",
                                    mode === "day" 
                                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" 
                                        : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                                )}>
                                    {mode === "day" ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
                                    {mode === "day" ? "Daytime" : "Evening"} Mode
                                </div>
                                <span className="text-white/20 text-sm">•</span>
                                <span className="text-white/40 text-sm font-medium">
                                    {places.length} places in Chennai
                                </span>
                                {/* Live data indicator */}
                                <span className="text-white/20 text-sm">•</span>
                                <div className={cn(
                                    "inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                    isLiveData 
                                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                        : "bg-white/5 text-white/40 border border-white/10"
                                )}>
                                    {isLiveData ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                                    {isLiveData ? 'Live' : 'Offline'}
                                </div>
                                {/* Refresh button */}
                                <button
                                    onClick={handleRefresh}
                                    disabled={loading}
                                    className="p-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors disabled:opacity-50"
                                >
                                    <RefreshCw className={cn("w-3 h-3 text-white/50", loading && "animate-spin")} />
                                </button>
                            </motion.div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex gap-2 p-1.5 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 shadow-2xl"
                    >
                        <button
                            onClick={() => setFilter("all")}
                            className={cn(
                                "px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300",
                                filter === 'all'
                                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                    : "text-white/30 hover:text-white/60"
                            )}
                        >
                            Origins
                        </button>
                        <button
                            onClick={() => setFilter("places")}
                            className={cn(
                                "px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300",
                                filter === 'places'
                                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                    : "text-white/30 hover:text-white/60"
                            )}
                        >
                            Sanctuaries
                        </button>
                    </motion.div>
                </header>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full"
                >
                    {loading && places.length === 0 ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
                            <p className="text-white/40 text-sm">Discovering experiences for you...</p>
                        </div>
                    ) : places.length === 0 ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
                            <p className="text-white/40 text-sm">No sanctuaries found for this emotion. Try selecting "Origins" to see all places.</p>
                        </div>
                    ) : (
                    <AnimatePresence mode="popLayout">
                        {places.map((place, index) => (
                            <motion.div
                                layout
                                key={place.id}
                                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        type: "spring",
                                        stiffness: 100,
                                        damping: 20,
                                        delay: index * 0.1
                                    }
                                }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                                whileHover={{ y: -10, transition: { duration: 0.4 } }}
                                onClick={() => {
                                    // Store place data for the detail page
                                    sessionStorage.setItem('selectedPlace', JSON.stringify(place));
                                    router.push(`/place/${place.id}`);
                                }}
                                className="group relative rounded-[2.5rem] overflow-hidden cursor-pointer bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-500 shadow-2xl aspect-[4/5]"
                            >
                                {/* card image - uses time-appropriate image */}
                                <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                                    <img
                                        src={getPlaceImage(place) || getPlaceholderImage(place.name, place.tags)}
                                        alt={place.name}
                                        className="w-full h-full object-cover saturate-[0.8] brightness-75 group-hover:brightness-90 group-hover:saturate-100 transition-all duration-700"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = getPlaceholderImage(place.name, place.tags);
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                                </div>

                                {/* badges */}
                                <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-10">
                                    {place.tags.includes(emotion) && (
                                        <div className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                                            Perfect Match
                                        </div>
                                    )}
                                    <div className="bg-white/10 backdrop-blur-2xl px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-[10px] font-black text-white border border-white/10">
                                        <Star className="w-3 h-3 text-orange-400 fill-orange-400" />
                                        {place.rating}
                                    </div>
                                </div>

                                {/* content */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                                    <div className="space-y-3">
                                        <div className="space-y-2">
                                            <h3 className="text-3xl font-display font-black text-white leading-tight group-hover:translate-x-2 transition-transform duration-500">
                                                {place.name}
                                            </h3>
                                            <div className="flex items-center gap-1.5 text-white/40 text-xs font-bold uppercase tracking-widest">
                                                <MapPin className="w-3.5 h-3.5" />
                                                {place.location.address.split(',')[0]}
                                            </div>
                                            {/* Time-appropriate description preview */}
                                            <p className="text-white/50 text-sm line-clamp-2 group-hover:text-white/70 transition-colors">
                                                {getPlaceDescription(place).slice(0, 80)}...
                                            </p>
                                        </div>

                                        {/* Time-appropriate features */}
                                        <div className="flex flex-wrap gap-1.5 pb-2">
                                            {getPlaceFeatures(place).slice(0, 3).map((feature, idx) => (
                                                <span key={idx} className="px-2 py-0.5 bg-white/5 rounded-full text-white/40 text-[9px] font-bold uppercase tracking-wider">
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                                            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-xl text-white/50 text-[10px] font-bold uppercase tracking-wider">
                                                <Clock className="w-3.5 h-3.5" />
                                                {place.bestTime.split(' ')[0]}
                                            </div>
                                            <div className={cn(
                                                "flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider",
                                                {
                                                    "bg-emerald-500/10 text-emerald-400": place.safetyLevel === 'high',
                                                    "bg-amber-500/10 text-amber-400": place.safetyLevel === 'moderate',
                                                    "bg-red-500/10 text-red-400": place.safetyLevel === 'caution',
                                                }
                                            )}>
                                                <Shield className="w-3.5 h-3.5" />
                                                {place.safetyLevel}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute inset-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    )}
                </motion.div>

                {/* Footer hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-24 text-white/5 text-xs font-bold tracking-[0.5em] uppercase pointer-events-none text-center"
                >
                    Soul Trip • Discovery Layer • v1.0
                </motion.div>

                {/* Map Toggle stays glassmorphic but matches dark theme */}
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
                    <motion.button
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            // Save current places to sessionStorage for the map view
                            sessionStorage.setItem('discoveryPlaces', JSON.stringify(places));
                            router.push(`/map?emotion=${emotion}&mode=${mode}`);
                        }}
                        className="px-8 py-4 bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.3em] flex items-center gap-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-white/20 transition-all hover:bg-orange-500 hover:text-white"
                    >
                        Map View 🗺️
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

export default function DiscoveryPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a0705] flex items-center justify-center font-bold text-white/10 uppercase tracking-[0.5em]">Scanning Soul Grid...</div>}>
            <DiscoveryContent />
        </Suspense>
    )
}
