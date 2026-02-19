// API Service - Connects to Spring Boot Backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export interface Place {
    id: string;
    placeId: string;
    name: string;
    description: string;
    image: string;
    address: string;
    latitude: number;
    longitude: number;
    rating: number;
    totalRatings: number;
    phoneNumber: string;
    openNow: boolean;
    openingHours: string;
    types: string[];
    tags: string[];
    modes: string[];
    safetyLevel: string;
    bestTime: string;
    features: string[];
    distance: number;
    priceLevel: string;
}

export interface Hotel {
    id: string;
    placeId: string;
    name: string;
    image: string;
    address: string;
    latitude: number;
    longitude: number;
    rating: number;
    totalRatings: number;
    phoneNumber: string;
    openNow: boolean;
    priceLevel: string;
    priceLevelNum: number;
    distance: number;
    amenities: string[];
    safetyNote: string;
}

export interface Restaurant {
    id: string;
    placeId: string;
    name: string;
    image: string;
    address: string;
    latitude: number;
    longitude: number;
    rating: number;
    totalRatings: number;
    phoneNumber: string;
    openNow: boolean;
    openingHours: string;
    priceLevel: string;
    priceLevelNum: number;
    distance: number;
    cuisineTypes: string[];
    deliveryAvailable: string;
    dineInAvailable: string;
}

export interface EmergencyService {
    id: string;
    placeId: string;
    name: string;
    type: string;
    image: string;
    address: string;
    latitude: number;
    longitude: number;
    rating: number;
    phoneNumber: string;
    openNow: boolean;
    distance: number;
    jurisdiction?: string;
    specialization?: string;
}

export interface PetrolStation {
    id: string;
    placeId: string;
    name: string;
    brand: string;
    brandColor: string;
    image: string;
    address: string;
    latitude: number;
    longitude: number;
    rating: number;
    phoneNumber: string;
    openNow: boolean;
    timing: string;
    distance: number;
    services: string[];
}

export interface SOSResponse {
    status: string;
    message: string;
    location: { lat: number; lng: number };
    nearestPolice: EmergencyService | null;
    nearestHospital: EmergencyService | null;
    emergencyNumbers: {
        police: string;
        ambulance: string;
        fire: string;
        women_helpline: string;
    };
}

// Helper function for API calls
async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });
    
    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    return response.json();
}

// Places API
export async function searchPlaces(
    emotion: string = 'calm',
    mode: string = 'day',
    lat?: number,
    lng?: number,
    radius?: number
): Promise<Place[]> {
    const params = new URLSearchParams({ emotion, mode });
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lng !== undefined) params.append('lng', lng.toString());
    if (radius !== undefined) params.append('radius', radius.toString());
    
    return fetchAPI<Place[]>(`/places/search?${params}`);
}

export async function getPlaceDetails(placeId: string): Promise<Place> {
    return fetchAPI<Place>(`/places/${placeId}`);
}

// Hotels API
export async function searchHotels(lat?: number, lng?: number, radius?: number): Promise<Hotel[]> {
    const params = new URLSearchParams();
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lng !== undefined) params.append('lng', lng.toString());
    if (radius !== undefined) params.append('radius', radius.toString());
    
    return fetchAPI<Hotel[]>(`/hotels?${params}`);
}

// Restaurants API
export async function searchRestaurants(lat?: number, lng?: number, radius?: number): Promise<Restaurant[]> {
    const params = new URLSearchParams();
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lng !== undefined) params.append('lng', lng.toString());
    if (radius !== undefined) params.append('radius', radius.toString());
    
    return fetchAPI<Restaurant[]>(`/restaurants?${params}`);
}

// Emergency Services API
export async function searchPoliceStations(lat?: number, lng?: number, radius?: number): Promise<EmergencyService[]> {
    const params = new URLSearchParams();
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lng !== undefined) params.append('lng', lng.toString());
    if (radius !== undefined) params.append('radius', radius.toString());
    
    return fetchAPI<EmergencyService[]>(`/emergency/police?${params}`);
}

export async function searchHospitals(lat?: number, lng?: number, radius?: number): Promise<EmergencyService[]> {
    const params = new URLSearchParams();
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lng !== undefined) params.append('lng', lng.toString());
    if (radius !== undefined) params.append('radius', radius.toString());
    
    return fetchAPI<EmergencyService[]>(`/emergency/hospitals?${params}`);
}

export async function triggerSOS(lat: number, lng: number, userId?: string, message?: string): Promise<SOSResponse> {
    const params = new URLSearchParams({
        lat: lat.toString(),
        lng: lng.toString(),
    });
    if (userId) params.append('userId', userId);
    if (message) params.append('message', message);
    
    return fetchAPI<SOSResponse>(`/emergency/sos?${params}`, { method: 'POST' });
}

// Petrol Stations API
export async function searchPetrolStations(lat?: number, lng?: number, radius?: number): Promise<PetrolStation[]> {
    const params = new URLSearchParams();
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lng !== undefined) params.append('lng', lng.toString());
    if (radius !== undefined) params.append('radius', radius.toString());
    
    return fetchAPI<PetrolStation[]>(`/petrol?${params}`);
}

// Geolocation helper
export function getCurrentLocation(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'));
            return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 60000,
        });
    });
}

// Google Maps URL generators
export function getGoogleMapsDirectionsUrl(destLat: number, destLng: number, destName?: string): string {
    const destination = destName 
        ? encodeURIComponent(destName)
        : `${destLat},${destLng}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
}

export function getGoogleMapsSearchUrl(query: string, lat?: number, lng?: number): string {
    let url = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
    if (lat !== undefined && lng !== undefined) {
        url += `/@${lat},${lng},15z`;
    }
    return url;
}

// Phone call helper
export function makePhoneCall(phoneNumber: string): void {
    window.location.href = `tel:${phoneNumber}`;
}
