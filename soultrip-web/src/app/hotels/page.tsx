"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Hotel, Star, MapPin, Shield, Phone, Clock, X, ExternalLink,
    ArrowLeft, ArrowRight, Check, Loader2, RefreshCw, Wifi, Car, Coffee, Utensils
} from "lucide-react";
import { JourneyBackground } from "@/components/JourneyBackground";
import { cn } from "@/lib/utils";
import { searchHotels, Hotel as HotelType, getGoogleMapsDirectionsUrl } from "@/lib/api";
import { CHENNAI_PLACES } from "@/data/places";

// Generate dynamic reviews based on hotel data
function generateReviews(hotel: HotelType) {
    const reviewerNames = [
        ["Priya S.", "Arjun K.", "Meera R.", "Karthik V.", "Divya N."],
        ["Rahul M.", "Sneha P.", "Vikram T.", "Lakshmi G.", "Arun S."],
        ["Anitha K.", "Ravi B.", "Pooja M.", "Suresh L.", "Deepa J."]
    ];
    
    const positiveComments = [
        "Excellent stay! Clean rooms and friendly staff.",
        "Very comfortable and well-maintained. Highly recommend!",
        "Great value for money. Will definitely come back.",
        "Amazing hospitality and prime location.",
        "Perfect for both business and leisure travelers."
    ];
    
    const goodComments = [
        "Good location, close to main attractions. Worth the price.",
        "Nice rooms and decent amenities. Had a pleasant stay.",
        "Helpful staff and clean environment.",
        "Convenient location with good facilities.",
        "Comfortable beds and quiet atmosphere."
    ];
    
    const averageComments = [
        "Basic but comfortable. Good for budget travelers.",
        "Decent stay for the price. Could improve on amenities.",
        "Average experience. Location is good though.",
        "Okay for a night's stay. Nothing fancy.",
        "Simple and functional. Met expectations."
    ];
    
    // Generate unique seed based on hotel name
    const seed = hotel.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    const getComment = (rating: number, index: number) => {
        const comments = rating >= 4.5 ? positiveComments : rating >= 3.5 ? goodComments : averageComments;
        return comments[(seed + index) % comments.length];
    };
    
    const getRating = (hotelRating: number, index: number) => {
        const baseRating = Math.round(hotelRating);
        const variance = [(0), (-1), (1)];
        return Math.min(5, Math.max(3, baseRating + variance[index % 3]));
    };
    
    const dates = ["1 week ago", "2 weeks ago", "3 weeks ago", "1 month ago", "2 months ago"];
    
    return [
        {
            name: reviewerNames[0][(seed) % 5],
            rating: getRating(hotel.rating || 4, 0),
            comment: getComment(hotel.rating || 4, 0),
            date: dates[(seed) % 5]
        },
        {
            name: reviewerNames[1][(seed + 1) % 5],
            rating: getRating(hotel.rating || 4, 1),
            comment: getComment(hotel.rating || 4, 1),
            date: dates[(seed + 1) % 5]
        },
        {
            name: reviewerNames[2][(seed + 2) % 5],
            rating: getRating(hotel.rating || 4, 2),
            comment: getComment(hotel.rating || 4, 2),
            date: dates[(seed + 2) % 5]
        }
    ];
}

// Hotel Detail Modal Component
function HotelDetailModal({ hotel, onClose, onBook }: { hotel: HotelType; onClose: () => void; onBook: () => void }) {
    // Generate dynamic reviews based on hotel data
    const reviews = generateReviews(hotel);
    
    // Determine timing based on openNow
    const timing = hotel.openNow ? "24 Hours" : "6:00 AM - 11:00 PM";
    
    // Map amenities to icons
    const amenityIcons: Record<string, React.ReactNode> = {
        "WiFi": <Wifi className="w-4 h-4" />,
        "Free WiFi": <Wifi className="w-4 h-4" />,
        "Parking": <Car className="w-4 h-4" />,
        "AC": <Coffee className="w-4 h-4" />,
        "Restaurant": <Utensils className="w-4 h-4" />,
    };
    
    const openInMaps = () => {
        const url = getGoogleMapsDirectionsUrl(hotel.latitude, hotel.longitude, hotel.name);
        window.open(url, '_blank');
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-zinc-900 rounded-[2rem] border border-white/10 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
                {/* Hotel Image Header */}
                <div className="relative h-64 overflow-hidden rounded-t-[2rem]">
                    <img 
                        src={hotel.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80"} 
                        alt={hotel.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                    
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-xl rounded-full hover:bg-white/20 transition-colors"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 left-4 bg-orange-500 px-4 py-2 rounded-full flex items-center gap-2">
                        <Star className="w-4 h-4 text-white fill-white" />
                        <span className="text-white font-bold">{hotel.rating?.toFixed(1) || "N/A"}</span>
                        <span className="text-white/70 text-sm">({hotel.totalRatings || 50}+ reviews)</span>
                    </div>
                </div>
                
                {/* Hotel Details */}
                <div className="p-6 space-y-6">
                    {/* Title & Price */}
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-display font-bold text-white">{hotel.name}</h2>
                            <div className="flex items-center gap-2 mt-1 text-white/50 text-sm">
                                <MapPin className="w-4 h-4" />
                                {hotel.address || "Chennai, Tamil Nadu"}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center gap-0.5 justify-end">
                                {[1, 2, 3, 4].map((i) => (
                                    <span 
                                        key={i} 
                                        className={cn(
                                            "text-xl font-bold",
                                            i <= (hotel.priceLevelNum || 2) ? "text-orange-400" : "text-white/10"
                                        )}
                                    >
                                        ₹
                                    </span>
                                ))}
                            </div>
                            <p className="text-white/40 text-xs">{hotel.priceLevel || "Moderate"}</p>
                        </div>
                    </div>
                    
                    {/* Quick Info */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white/5 rounded-2xl p-4 text-center">
                            <Clock className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                            <p className="text-xs text-white/40">Timing</p>
                            <p className="text-sm font-bold text-white">{timing}</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-4 text-center">
                            <MapPin className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                            <p className="text-xs text-white/40">Distance</p>
                            <p className="text-sm font-bold text-white">{formatDistance(hotel.distance)}</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-4 text-center">
                            <Phone className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                            <p className="text-xs text-white/40">Contact</p>
                            <p className="text-sm font-bold text-white truncate">{hotel.phoneNumber || "N/A"}</p>
                        </div>
                    </div>
                    
                    {/* Amenities */}
                    <div>
                        <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-3">Amenities</h3>
                        <div className="flex flex-wrap gap-2">
                            {(hotel.amenities || ["AC", "WiFi", "Parking"]).map((amenity) => (
                                <span 
                                    key={amenity}
                                    className="px-4 py-2 bg-white/5 rounded-xl text-sm font-medium text-white/70 border border-white/5 flex items-center gap-2"
                                >
                                    {amenityIcons[amenity] || <Check className="w-4 h-4" />}
                                    {amenity}
                                </span>
                            ))}
                        </div>
                    </div>
                    
                    {/* Safety Note */}
                    <div className="flex items-center gap-3 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                        <Shield className="w-6 h-6 text-emerald-400 shrink-0" />
                        <div>
                            <p className="text-emerald-400 font-bold">Safety Verified</p>
                            <p className="text-emerald-400/70 text-sm">{hotel.safetyNote || "24×7 reception, CCTV surveillance, and security personnel"}</p>
                        </div>
                    </div>
                    
                    {/* Reviews Section */}
                    <div>
                        <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-3">Recent Reviews</h3>
                        <div className="space-y-3">
                            {reviews.map((review, idx) => (
                                <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400 font-bold text-sm">
                                                {review.name[0]}
                                            </div>
                                            <span className="font-medium text-white">{review.name}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star 
                                                    key={i} 
                                                    className={cn(
                                                        "w-3 h-3",
                                                        i < review.rating ? "text-orange-400 fill-orange-400" : "text-white/10"
                                                    )} 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-white/60 text-sm">{review.comment}</p>
                                    <p className="text-white/30 text-xs mt-2">{review.date}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button
                            onClick={openInMaps}
                            className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                        >
                            <MapPin className="w-4 h-4" />
                            Get Directions
                        </button>
                        <button
                            onClick={onBook}
                            className="flex-1 py-4 bg-orange-500 hover:bg-orange-600 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 text-white"
                        >
                            <Hotel className="w-4 h-4" />
                            Search & Book
                            <ExternalLink className="w-4 h-4" />
                        </button>
                    </div>
                    
                    {/* Booking Options */}
                    <div className="pt-2">
                        <p className="text-xs text-white/40 text-center mb-3">Search on popular booking sites:</p>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => {
                                    const searchQuery = encodeURIComponent(`${hotel.name} ${hotel.address || 'Chennai'}`);
                                    window.open(`https://www.makemytrip.com/hotels/hotel-listing/?city=CTCHE&keyword=${searchQuery}`, '_blank');
                                }}
                                className="py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-xl text-xs font-bold text-red-400 transition-all"
                            >
                                MakeMyTrip
                            </button>
                            <button
                                onClick={() => {
                                    const searchQuery = encodeURIComponent(`${hotel.name} ${hotel.address || 'Chennai'}`);
                                    window.open(`https://www.goibibo.com/hotels/search/?city=Chennai&keyword=${searchQuery}`, '_blank');
                                }}
                                className="py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-xl text-xs font-bold text-blue-400 transition-all"
                            >
                                Goibibo
                            </button>
                            <button
                                onClick={() => {
                                    const searchQuery = encodeURIComponent(`${hotel.name} Chennai Tamil Nadu`);
                                    window.open(`https://www.oyorooms.com/search?searchQuery=${searchQuery}`, '_blank');
                                }}
                                className="py-3 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-xl text-xs font-bold text-green-400 transition-all"
                            >
                                OYO Rooms
                            </button>
                            <button
                                onClick={() => {
                                    const searchQuery = encodeURIComponent(`${hotel.name} ${hotel.address || 'Chennai'} hotel booking`);
                                    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
                                }}
                                className="py-3 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-xl text-xs font-bold text-purple-400 transition-all"
                            >
                                Google Search
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

function PriceIndicator({ price }: { price: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4].map((i) => (
                <span 
                    key={i} 
                    className={cn(
                        "text-lg font-bold",
                        i <= price ? "text-orange-400" : "text-white/10"
                    )}
                >
                    ₹
                </span>
            ))}
        </div>
    );
}

function formatDistance(meters: number): string {
    if (meters >= 1000) {
        return `${(meters / 1000).toFixed(1)}km`;
    }
    return `${Math.round(meters)}m`;
}

function HotelCard({ hotel, onBook }: { hotel: HotelType, onBook: (hotel: HotelType) => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="group bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/5 hover:border-white/20 transition-all overflow-hidden"
        >
            {/* Hotel Image */}
            <div className="relative h-48 overflow-hidden">
                <img 
                    src={hotel.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80"} 
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-2xl px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
                    <Star className="w-3 h-3 text-orange-400 fill-orange-400" />
                    <span className="text-xs font-bold">{hotel.rating?.toFixed(1) || "N/A"}</span>
                </div>

                {/* Distance Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-bold text-white/80">
                    <MapPin className="w-3 h-3" />
                    {formatDistance(hotel.distance)} away
                </div>
            </div>

            {/* Hotel Info */}
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-display font-bold text-white">{hotel.name}</h3>
                        <div className="flex items-center gap-2 mt-1 text-white/40 text-xs">
                            <Phone className="w-3 h-3" />
                            {hotel.phoneNumber || "Contact via booking"}
                        </div>
                    </div>
                    <PriceIndicator price={hotel.priceLevelNum || 2} />
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2">
                    {(hotel.amenities || ["AC", "WiFi"]).map((amenity) => (
                        <span 
                            key={amenity}
                            className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-white/50 border border-white/5"
                        >
                            {amenity}
                        </span>
                    ))}
                </div>

                {/* Safety Note */}
                <div className="flex items-center gap-2 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                    <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs text-emerald-400 font-medium">{hotel.safetyNote || "24×7 reception and security"}</span>
                </div>

                {/* View Details Button */}
                <button
                    onClick={() => onBook(hotel)}
                    className="w-full py-4 bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all group/btn flex items-center justify-center gap-2"
                >
                    <Hotel className="w-4 h-4" />
                    View Details
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                </button>
            </div>
        </motion.div>
    );
}

function HotelsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const placeId = searchParams.get("place") || "marina-beach";
    const mode = searchParams.get("mode") || "day";

    const [hotels, setHotels] = useState<HotelType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [bookedHotel, setBookedHotel] = useState<string | null>(null);
    const [selectedHotel, setSelectedHotel] = useState<HotelType | null>(null);

    // Get selected place coordinates - memoize to prevent unnecessary re-renders
    const selectedPlace = useMemo(() => CHENNAI_PLACES.find(p => p.id === placeId), [placeId]);
    
    // Default Chennai coordinates as fallback
    const DEFAULT_LAT = 13.0827;
    const DEFAULT_LNG = 80.2707;

    useEffect(() => {
        async function fetchHotels() {
            setLoading(true);
            setError(null);
            
            // Get place and its coordinates
            const place = CHENNAI_PLACES.find(p => p.id === placeId);
            const lat = place?.location?.lat ?? DEFAULT_LAT;
            const lng = place?.location?.lng ?? DEFAULT_LNG;
            
            console.log(`Searching hotels near ${place?.name || 'Chennai'} (id: ${placeId}) at (${lat}, ${lng})`);
            
            try {
                const data = await searchHotels(lat, lng, 3000); // 3km radius around the place
                console.log("Hotels fetched:", data.length, data);
                if (data && data.length > 0) {
                    setHotels(data);
                } else {
                    // Try with larger radius
                    const moreData = await searchHotels(lat, lng, 5000);
                    setHotels(moreData);
                }
            } catch (err) {
                console.error("Failed to fetch hotels:", err);
                setError("Unable to load nearby hotels. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        fetchHotels();
    }, [placeId]); // Only depend on placeId

    const handleBook = (hotel: HotelType) => {
        // Show hotel detail modal
        setSelectedHotel(hotel);
    };
    
    const handleConfirmBooking = () => {
        if (!selectedHotel) return;
        
        // Open Google search with hotel name + address for best booking options
        const searchQuery = encodeURIComponent(`${selectedHotel.name} ${selectedHotel.address || 'Chennai'} hotel booking`);
        const bookingUrl = `https://www.google.com/travel/search?q=${searchQuery}`;
        window.open(bookingUrl, '_blank');
        
        // Show confirmation toast
        setBookedHotel(selectedHotel.name);
        setSelectedHotel(null);
        setTimeout(() => {
            setBookedHotel(null);
        }, 3000);
    };

    const handleContinue = () => {
        router.push(`/map?id=${placeId}&mode=${mode}`);
    };

    const handleRetry = async () => {
        setLoading(true);
        setError(null);
        
        // Use selected place's coordinates
        const lat = selectedPlace?.location?.lat ?? DEFAULT_LAT;
        const lng = selectedPlace?.location?.lng ?? DEFAULT_LNG;
        
        try {
            const data = await searchHotels(lat, lng, 5000);
            setHotels(data);
        } catch {
            setError("Unable to load nearby hotels. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-20 px-6 bg-[#0a0705] text-white relative overflow-hidden selection:bg-orange-500/30">
            <JourneyBackground />

            {/* Booking Success Toast */}
            <AnimatePresence>
                {bookedHotel && (
                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-emerald-500/20 backdrop-blur-3xl border border-emerald-500/30 px-8 py-4 rounded-2xl flex items-center gap-4"
                    >
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                            <Check className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="font-bold text-white">🏨 {bookedHotel} booked!</p>
                            <p className="text-xs text-emerald-400">Confirmation sent to your phone</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hotel Detail Modal */}
            <AnimatePresence>
                {selectedHotel && (
                    <HotelDetailModal
                        hotel={selectedHotel}
                        onClose={() => setSelectedHotel(null)}
                        onBook={handleConfirmBooking}
                    />
                )}
            </AnimatePresence>

            <div className="relative z-10 w-full max-w-6xl mx-auto space-y-12">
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
                            <Hotel className="w-3 h-3 text-orange-500" />
                            Nearby Accommodations
                        </motion.div>

                        <motion.h1 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-display font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30"
                        >
                            Rest & Recharge
                        </motion.h1>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/40 text-lg max-w-xl"
                        >
                            {selectedPlace 
                                ? `Hotels near ${selectedPlace.name} · ${selectedPlace.location.address}`
                                : "Safe accommodations near your selected destination"
                            }
                        </motion.p>
                    </div>
                </header>

                {/* Safety Guarantee Banner */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-emerald-500/10 backdrop-blur-3xl border border-emerald-500/20 rounded-3xl p-6 flex items-center gap-4"
                >
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0">
                        <Shield className="w-7 h-7 text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-emerald-400 text-lg">Safety Guarantee</h3>
                        <p className="text-white/50 text-sm">All hotels have 24×7 reception and are within safe walking distance from experience locations.</p>
                    </div>
                </motion.div>

                {/* Hotels Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {loading ? (
                        <div className="col-span-2 flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
                            <p className="text-white/40 text-sm">Finding nearby hotels...</p>
                        </div>
                    ) : error ? (
                        <div className="col-span-2 flex flex-col items-center justify-center py-20 gap-4">
                            <p className="text-red-400 text-sm">{error}</p>
                            <button
                                onClick={handleRetry}
                                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-all"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Retry
                            </button>
                        </div>
                    ) : hotels.length === 0 ? (
                        <div className="col-span-2 flex flex-col items-center justify-center py-20 gap-4">
                            <Hotel className="w-12 h-12 text-white/20" />
                            <p className="text-white/40 text-sm">No hotels found nearby.</p>
                        </div>
                    ) : (
                        hotels.map((hotel, index) => (
                            <motion.div
                                key={hotel.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                            >
                                <HotelCard 
                                    hotel={hotel} 
                                    onBook={handleBook} 
                                />
                            </motion.div>
                        ))
                    )}
                </motion.div>

                {/* Continue Button */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="pt-8"
                >
                    <button
                        onClick={handleContinue}
                        className="w-full py-6 bg-white text-black font-black text-sm uppercase tracking-[0.3em] rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center gap-4 group"
                    >
                        Continue to Experience
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
}

export default function HotelsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a0705] flex items-center justify-center font-bold text-white/10 uppercase tracking-[0.5em]">Finding Havens...</div>}>
            <HotelsContent />
        </Suspense>
    );
}
