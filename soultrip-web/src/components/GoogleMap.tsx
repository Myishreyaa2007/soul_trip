"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Loader2, MapPin, Navigation } from "lucide-react";

interface GoogleMapProps {
    center: { lat: number; lng: number };
    zoom?: number;
    markers?: Array<{
        position: { lat: number; lng: number };
        title: string;
        icon?: string;
        onClick?: () => void;
    }>;
    routeDestination?: { lat: number; lng: number };
    showUserLocation?: boolean;
    className?: string;
    onMapClick?: (lat: number, lng: number) => void;
}

declare global {
    interface Window {
        google: typeof google;
        initGoogleMaps: () => void;
    }
}

export function GoogleMap({
    center,
    zoom = 14,
    markers = [],
    routeDestination,
    showUserLocation = true,
    className = "",
    onMapClick,
}: GoogleMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<google.maps.Map | null>(null);
    const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

    // Load Google Maps Script
    useEffect(() => {
        const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
        
        if (!apiKey) {
            setError("Google Maps API key not configured");
            setIsLoaded(true);
            return;
        }

        if (window.google) {
            setIsLoaded(true);
            return;
        }

        const script = document.createElement("script");
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,directions`;
        script.async = true;
        script.defer = true;
        script.onload = () => setIsLoaded(true);
        script.onerror = () => {
            setError("Failed to load Google Maps");
            setIsLoaded(true);
        };
        document.head.appendChild(script);

        return () => {
            // Cleanup if needed
        };
    }, []);

    // Get user location
    useEffect(() => {
        if (showUserLocation && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (err) => console.log("Geolocation error:", err),
                { enableHighAccuracy: true }
            );
        }
    }, [showUserLocation]);

    // Initialize map
    useEffect(() => {
        if (!isLoaded || !mapRef.current || !window.google || error) return;

        const map = new window.google.maps.Map(mapRef.current, {
            center,
            zoom,
            styles: darkMapStyle,
            disableDefaultUI: true,
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
        });

        mapInstanceRef.current = map;

        // Add click listener
        if (onMapClick) {
            map.addListener("click", (e: google.maps.MapMouseEvent) => {
                if (e.latLng) {
                    onMapClick(e.latLng.lat(), e.latLng.lng());
                }
            });
        }

        // Add markers
        markers.forEach((marker) => {
            const mapMarker = new window.google.maps.Marker({
                position: marker.position,
                map,
                title: marker.title,
                icon: marker.icon ? {
                    url: marker.icon,
                    scaledSize: new window.google.maps.Size(40, 40),
                } : undefined,
                animation: window.google.maps.Animation.DROP,
            });

            if (marker.onClick) {
                mapMarker.addListener("click", marker.onClick);
            }
        });

        // Add user location marker
        if (userLocation) {
            new window.google.maps.Marker({
                position: userLocation,
                map,
                title: "Your Location",
                icon: {
                    path: window.google.maps.SymbolPath.CIRCLE,
                    scale: 10,
                    fillColor: "#4285F4",
                    fillOpacity: 1,
                    strokeColor: "#ffffff",
                    strokeWeight: 3,
                },
            });
        }

        // Draw route if destination provided
        if (routeDestination && userLocation) {
            const directionsService = new window.google.maps.DirectionsService();
            const directionsRenderer = new window.google.maps.DirectionsRenderer({
                map,
                suppressMarkers: false,
                polylineOptions: {
                    strokeColor: "#f97316",
                    strokeWeight: 5,
                    strokeOpacity: 0.8,
                },
            });

            directionsRendererRef.current = directionsRenderer;

            directionsService.route(
                {
                    origin: userLocation,
                    destination: routeDestination,
                    travelMode: window.google.maps.TravelMode.DRIVING,
                },
                (result, status) => {
                    if (status === "OK" && result) {
                        directionsRenderer.setDirections(result);
                    }
                }
            );
        }

        return () => {
            if (directionsRendererRef.current) {
                directionsRendererRef.current.setMap(null);
            }
        };
    }, [isLoaded, center, zoom, markers, routeDestination, userLocation, error, onMapClick]);

    if (error) {
        return (
            <div className={`bg-zinc-900 rounded-3xl flex items-center justify-center ${className}`}>
                <div className="text-center space-y-4 p-8">
                    <MapPin className="w-12 h-12 text-orange-500 mx-auto" />
                    <p className="text-white/60 text-sm">Map unavailable</p>
                    <p className="text-white/30 text-xs">{error}</p>
                    <button
                        onClick={() => window.open(`https://www.google.com/maps/@${center.lat},${center.lng},15z`, "_blank")}
                        className="px-6 py-2 bg-orange-500 text-white rounded-full text-sm font-bold hover:bg-orange-600 transition-colors"
                    >
                        Open in Google Maps
                    </button>
                </div>
            </div>
        );
    }

    if (!isLoaded) {
        return (
            <div className={`bg-zinc-900 rounded-3xl flex items-center justify-center ${className}`}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                    <Loader2 className="w-8 h-8 text-orange-500" />
                </motion.div>
            </div>
        );
    }

    return (
        <div className={`relative rounded-3xl overflow-hidden ${className}`}>
            <div ref={mapRef} className="w-full h-full min-h-[300px]" />
            
            {/* Floating Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                {userLocation && (
                    <button
                        onClick={() => mapInstanceRef.current?.panTo(userLocation)}
                        className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors"
                    >
                        <Navigation className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    );
}

// Dark theme map style
const darkMapStyle: google.maps.MapTypeStyle[] = [
    { elementType: "geometry", stylers: [{ color: "#1a1a1a" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a1a1a" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    {
        featureType: "administrative.locality",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#263c3f" }],
    },
    {
        featureType: "poi.park",
        elementType: "labels.text.fill",
        stylers: [{ color: "#6b9a76" }],
    },
    {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#38414e" }],
    },
    {
        featureType: "road",
        elementType: "geometry.stroke",
        stylers: [{ color: "#212a37" }],
    },
    {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#9ca5b3" }],
    },
    {
        featureType: "road.highway",
        elementType: "geometry",
        stylers: [{ color: "#746855" }],
    },
    {
        featureType: "road.highway",
        elementType: "geometry.stroke",
        stylers: [{ color: "#1f2835" }],
    },
    {
        featureType: "road.highway",
        elementType: "labels.text.fill",
        stylers: [{ color: "#f3d19c" }],
    },
    {
        featureType: "transit",
        elementType: "geometry",
        stylers: [{ color: "#2f3948" }],
    },
    {
        featureType: "transit.station",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#17263c" }],
    },
    {
        featureType: "water",
        elementType: "labels.text.fill",
        stylers: [{ color: "#515c6d" }],
    },
    {
        featureType: "water",
        elementType: "labels.text.stroke",
        stylers: [{ color: "#17263c" }],
    },
];

export default GoogleMap;
