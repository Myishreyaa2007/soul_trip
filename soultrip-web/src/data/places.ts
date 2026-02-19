export type TripMode = 'day' | 'night';
export type Emotion = 'calm' | 'spiritual' | 'joyful' | 'adventure' | 'healing' | 'solo';

export interface Place {
    id: string;
    name: string;
    description: string;
    image: string;
    dayImage?: string;       // Optional different image for day time
    nightImage?: string;     // Optional different image for night time
    dayDescription?: string;  // Description specific to day visits
    nightDescription?: string; // Description specific to night visits
    location: {
        lat: number;
        lng: number;
        address: string;
    };
    tags: Emotion[];
    modes: TripMode[];
    rating: number;
    safetyLevel: 'high' | 'moderate' | 'caution';
    bestTime: string;
    features: string[];
    dayFeatures?: string[];   // Features available during day
    nightFeatures?: string[]; // Features available at night
    nearby: {
        hospitals: number;
        police: number;
        petrol: number;
    };
}

// Helper to check if it's currently night time (6 PM to 6 AM)
export function isNightTime(): boolean {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6;
}

// Get current time period name
export function getTimePeriod(): 'morning' | 'afternoon' | 'evening' | 'night' {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
}

// Get mood-specific greeting
export function getMoodGreeting(emotion: Emotion): string {
    const greetings: Record<Emotion, Record<string, string>> = {
        calm: {
            morning: "Start your peaceful morning journey",
            afternoon: "Find your afternoon serenity",
            evening: "Embrace the calm of dusk",
            night: "Let the night bring tranquility"
        },
        spiritual: {
            morning: "Begin your sacred morning pilgrimage",
            afternoon: "Seek divine blessings this afternoon",
            evening: "Experience spiritual twilight",
            night: "Connect with the divine under stars"
        },
        joyful: {
            morning: "Rise and shine with joy!",
            afternoon: "Make this afternoon unforgettable",
            evening: "Let the fun continue into evening",
            night: "The night is young - let's celebrate!"
        },
        adventure: {
            morning: "Adventure awaits this morning!",
            afternoon: "Conquer new territories today",
            evening: "Chase the sunset adventure",
            night: "Embrace the thrill of the night"
        },
        healing: {
            morning: "Begin your healing journey with sunrise",
            afternoon: "Find restoration this afternoon",
            evening: "Let evening bring inner peace",
            night: "Heal under the gentle moonlight"
        },
        solo: {
            morning: "Your solo journey begins with dawn",
            afternoon: "Explore at your own pace",
            evening: "Enjoy your evening of solitude",
            night: "Find yourself in the quiet night"
        }
    };
    return greetings[emotion][getTimePeriod()];
}

// Get the appropriate description based on time
export function getPlaceDescription(place: Place): string {
    if (!place) return '';
    if (isNightTime()) {
        return place.nightDescription || place.description || '';
    }
    return place.dayDescription || place.description || '';
}

// Get the appropriate image based on time
export function getPlaceImage(place: Place): string {
    if (!place) return '';
    if (isNightTime()) {
        return place.nightImage || place.image || '';
    }
    return place.dayImage || place.image || '';
}

// Get the appropriate features based on time
export function getPlaceFeatures(place: Place): string[] {
    if (!place) return [];
    if (isNightTime()) {
        return place.nightFeatures || place.features || [];
    }
    return place.dayFeatures || place.features || [];
}

// Get places filtered by current time of day
export function getPlacesByTimeOfDay(places: Place[]): Place[] {
    const nightTime = isNightTime();
    const currentMode: TripMode = nightTime ? 'night' : 'day';
    return places.filter(place => place.modes.includes(currentMode));
}

// Get places filtered by emotion AND time
export function getPlacesByEmotionAndTime(places: Place[], emotion: Emotion): Place[] {
    const nightTime = isNightTime();
    const currentMode: TripMode = nightTime ? 'night' : 'day';
    
    return places
        .filter(place => place.modes.includes(currentMode))
        .sort((a, b) => {
            // Prioritize places that match the emotion
            const aMatch = a.tags.includes(emotion) ? 1 : 0;
            const bMatch = b.tags.includes(emotion) ? 1 : 0;
            return bMatch - aMatch;
        });
}

export const CHENNAI_PLACES: Place[] = [
    // ==================== CALM MOOD PLACES ====================
    {
        id: 'marina-beach',
        name: 'Marina Beach',
        description: 'The second longest urban beach in the world spanning 13 km. Perfect for a calming walk, witnessing beautiful sunrise, or peaceful evening strolls along the shore.',
        dayDescription: '🌅 Watch the golden sunrise paint the sky. Morning joggers, fresh sea breeze, and the gentle waves create a serene atmosphere perfect for peaceful walks.',
        nightDescription: '🌙 City lights shimmer on the calm waters. Cool evening breeze, lit-up promenade, and the sound of waves make for a magical nighttime experience.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
        dayImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
        nightImage: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0500,
            lng: 80.2824,
            address: 'Marina Beach Road, Triplicane, Chennai 600005',
        },
        tags: ['calm', 'joyful', 'solo', 'healing'],
        modes: ['day', 'night'],
        rating: 4.5,
        safetyLevel: 'high',
        bestTime: 'Sunrise (5:30 AM) or Evening (5:00 PM - 7:00 PM)',
        features: ['Food Stalls', 'Horse Riding', 'Lighthouse View', 'Ice Cream Vendors'],
        dayFeatures: ['Sunrise Views', 'Morning Jogging', 'Horse Riding', 'Photography'],
        nightFeatures: ['Food Stalls', 'Ice Cream', 'City Lights', 'Cool Breeze'],
        nearby: { hospitals: 1.2, police: 0.5, petrol: 2.0 }
    },
    {
        id: 'theosophical-society',
        name: 'Theosophical Society Gardens',
        description: 'A 260-acre peaceful sanctuary with ancient banyan trees, serene gardens, and spiritual libraries. The perfect escape from city chaos for meditation and reflection.',
        dayDescription: '☀️ Sunlight filters through the 450-year-old banyan tree, creating a mystical atmosphere. Morning meditation sessions and quiet walks through lush gardens.',
        image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0064,
            lng: 80.2659,
            address: 'Besant Avenue, Adyar, Chennai 600020',
        },
        tags: ['calm', 'spiritual', 'healing', 'solo'],
        modes: ['day'],
        rating: 4.7,
        safetyLevel: 'high',
        bestTime: '8:30 AM - 5:00 PM (Closed Sundays)',
        features: ['Ancient Banyan Tree', 'Library', 'Meditation Spots', 'Gardens'],
        dayFeatures: ['Morning Meditation', 'Library Visit', 'Banyan Tree', 'Bird Watching'],
        nearby: { hospitals: 1.5, police: 1.0, petrol: 1.2 }
    },
    {
        id: 'semmozhi-poonga',
        name: 'Semmozhi Poonga Botanical Garden',
        description: 'A beautifully landscaped 20-acre botanical garden in the heart of Chennai with themed sections, fountains, and over 500 species of plants.',
        dayDescription: '🌸 Colorful blooms, dancing fountains, and butterfly gardens come alive in daylight. Perfect for leisurely afternoon walks among exotic plants.',
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0647,
            lng: 80.2546,
            address: 'Cathedral Road, Gopalapuram, Chennai 600086',
        },
        tags: ['calm', 'healing', 'solo', 'joyful'],
        modes: ['day'],
        rating: 4.4,
        safetyLevel: 'high',
        bestTime: '10:00 AM - 7:30 PM',
        features: ['Themed Gardens', 'Fountains', 'Walking Paths', 'Butterfly Garden'],
        dayFeatures: ['Flower Photography', 'Butterfly Garden', 'Fountain Shows', 'Picnic Spots'],
        nearby: { hospitals: 0.8, police: 0.5, petrol: 0.6 }
    },
    {
        id: 'napier-bridge-promenade',
        name: 'Napier Bridge Evening Promenade',
        description: 'The iconic illuminated Napier Bridge over Cooum River offers a beautiful nighttime walk with city lights reflecting on the water.',
        nightDescription: '✨ The bridge glows with golden lights as city reflections dance on the river. A romantic evening walk with stunning urban night views.',
        image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0668,
            lng: 80.2786,
            address: 'Napier Bridge, Fort St. George, Chennai 600009',
        },
        tags: ['calm', 'solo', 'joyful'],
        modes: ['night'],
        rating: 4.3,
        safetyLevel: 'high',
        bestTime: '7:00 PM - 10:00 PM',
        features: ['City Lights', 'River Views', 'Historical Landmark', 'Photography'],
        nearby: { hospitals: 0.8, police: 0.3, petrol: 1.0 }
    },
    {
        id: 'broken-bridge',
        name: 'Broken Bridge Sunset Point',
        description: 'A scenic broken bridge at the Adyar estuary where river meets the sea. Popular spot for watching stunning sunsets and peaceful contemplation.',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0048,
            lng: 80.2712,
            address: 'Adyar River Mouth, Besant Nagar, Chennai 600090',
        },
        tags: ['calm', 'solo', 'healing'],
        modes: ['day'],
        rating: 4.6,
        safetyLevel: 'moderate',
        bestTime: '5:00 PM - 6:30 PM (Sunset)',
        features: ['Sunset Views', 'Bird Watching', 'Photography', 'Quiet Atmosphere'],
        nearby: { hospitals: 2.0, police: 1.5, petrol: 1.8 }
    },

    // ==================== SPIRITUAL MOOD PLACES ====================
    {
        id: 'kapaleeshwarar-temple',
        name: 'Kapaleeshwarar Temple',
        description: 'A magnificent 7th-century Dravidian temple dedicated to Lord Shiva. The towering gopuram and intricate carvings create a deeply spiritual atmosphere.',
        dayDescription: '🕉️ Morning poojas fill the air with sacred chants. The gopuram sculptures glow in sunlight, revealing intricate details of ancient craftsmanship.',
        nightDescription: '🪔 Oil lamps illuminate the sanctum as evening aarti begins. The temple tank reflects golden lights creating a divine atmosphere.',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0336,
            lng: 80.2698,
            address: 'Kapaleeshwarar Sannadhi Street, Mylapore, Chennai 600004',
        },
        tags: ['spiritual', 'calm', 'healing'],
        modes: ['day', 'night'],
        rating: 4.8,
        safetyLevel: 'high',
        bestTime: '5:30 AM - 12:00 PM or 4:00 PM - 9:00 PM',
        features: ['Ancient Architecture', 'Daily Poojas', 'Tank', 'Evening Aarti'],
        dayFeatures: ['Morning Pooja', 'Gopuram Photography', 'Temple Tank', 'Mylapore Market'],
        nightFeatures: ['Evening Aarti', 'Oil Lamp Lighting', 'Peaceful Darshan', 'Street Food'],
        nearby: { hospitals: 1.5, police: 1.0, petrol: 1.5 }
    },
    {
        id: 'parthasarathy-temple',
        name: 'Parthasarathy Temple',
        description: 'One of the oldest temples in Chennai dating back to 8th century, dedicated to Lord Krishna. Features stunning Pallava and Vijayanagara architecture.',
        dayDescription: '☀️ Ancient stone carvings tell stories of Krishna\'s life. Morning darshan with fewer crowds allows for peaceful prayers.',
        nightDescription: '🌙 The temple glows with traditional lamps. Evening prayers and bhajans create a deeply devotional atmosphere.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0589,
            lng: 80.2732,
            address: 'Triplicane High Road, Triplicane, Chennai 600005',
        },
        tags: ['spiritual', 'calm', 'healing'],
        modes: ['day', 'night'],
        rating: 4.7,
        safetyLevel: 'high',
        bestTime: '6:00 AM - 12:30 PM or 4:00 PM - 9:00 PM',
        features: ['Ancient Temple', 'Pallava Architecture', 'Krishna Shrine', 'Tank'],
        dayFeatures: ['Morning Darshan', 'Architecture Tour', 'Photography', 'Tank Visit'],
        nightFeatures: ['Evening Bhajans', 'Lamp Ceremony', 'Peaceful Prayers', 'Cool Breeze'],
        nearby: { hospitals: 0.8, police: 0.5, petrol: 1.0 }
    },
    {
        id: 'santhome-basilica',
        name: 'San Thome Basilica',
        description: 'A beautiful neo-Gothic Catholic basilica built over the tomb of St. Thomas the Apostle. One of only three churches built over an apostle\'s tomb.',
        dayDescription: '✝️ Sunlight streams through stained glass windows, painting the interior with rainbow colors. Quiet morning Mass and peaceful prayers.',
        nightDescription: '🕯️ The basilica is beautifully illuminated. Evening Mass and the serene atmosphere make for deep spiritual reflection.',
        image: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0329,
            lng: 80.2781,
            address: 'San Thome High Road, Mylapore, Chennai 600004',
        },
        tags: ['spiritual', 'calm', 'healing', 'solo'],
        modes: ['day', 'night'],
        rating: 4.6,
        safetyLevel: 'high',
        bestTime: '6:00 AM - 8:00 PM',
        features: ['Gothic Architecture', 'Tomb of St. Thomas', 'Museum', 'Beach Nearby'],
        dayFeatures: ['Stained Glass Views', 'Museum Visit', 'Morning Mass', 'Beach Walk'],
        nightFeatures: ['Evening Mass', 'Illuminated Facade', 'Peaceful Prayer', 'Cool Sea Breeze'],
        nearby: { hospitals: 1.2, police: 0.8, petrol: 1.5 }
    },
    {
        id: 'vadapalani-murugan-temple',
        name: 'Vadapalani Murugan Temple',
        description: 'A famous temple dedicated to Lord Murugan, known for its powerful spiritual energy and evening aarti ceremonies.',
        dayDescription: '🌞 Devotees offer prayers throughout the day. The temple\'s vibrant energy is palpable during morning abhishekam.',
        nightDescription: '🔥 The evening deeparadhana (lamp ceremony) is a soul-stirring experience. The temple radiates divine energy under starlit sky.',
        image: 'https://images.unsplash.com/photo-1600525617728-25e81c8c7cca?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0509,
            lng: 80.2124,
            address: 'Arcot Road, Vadapalani, Chennai 600026',
        },
        tags: ['spiritual', 'healing'],
        modes: ['day', 'night'],
        rating: 4.5,
        safetyLevel: 'high',
        bestTime: '5:00 AM - 12:30 PM or 4:00 PM - 9:30 PM',
        features: ['Murugan Temple', 'Evening Aarti', 'Prasadam', 'Accessible'],
        nearby: { hospitals: 0.5, police: 0.3, petrol: 0.4 }
    },
    {
        id: 'mahabalipuram-temples',
        name: 'Mahabalipuram Shore Temple',
        description: 'UNESCO World Heritage Site featuring 7th-8th century rock-cut temples by the sea. Witness the magical evening illumination of ancient monuments.',
        image: 'https://images.unsplash.com/photo-1621427639969-95e8f0e7bc48?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.6169,
            lng: 80.1993,
            address: 'Shore Temple Road, Mahabalipuram, Chennai 603104',
        },
        tags: ['spiritual', 'adventure', 'calm'],
        modes: ['day', 'night'],
        rating: 4.9,
        safetyLevel: 'high',
        bestTime: '6:00 AM - 6:00 PM (Night show 6:30 PM - 7:30 PM)',
        features: ['UNESCO Site', 'Rock-Cut Temples', 'Beach', 'Sound & Light Show'],
        nearby: { hospitals: 5.0, police: 1.0, petrol: 2.0 }
    },
    {
        id: 'ramakrishna-math',
        name: 'Sri Ramakrishna Math',
        description: 'A peaceful spiritual center with beautiful temple architecture, meditation halls, and serene gardens. Perfect for inner reflection.',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0028,
            lng: 80.2595,
            address: 'Ramakrishna Math Road, Mylapore, Chennai 600004',
        },
        tags: ['spiritual', 'calm', 'healing', 'solo'],
        modes: ['day', 'night'],
        rating: 4.8,
        safetyLevel: 'high',
        bestTime: '5:00 AM - 11:30 AM or 3:30 PM - 9:00 PM',
        features: ['Temple', 'Meditation Hall', 'Book Store', 'Evening Prayer'],
        nearby: { hospitals: 1.0, police: 0.8, petrol: 1.2 }
    },

    // ==================== JOYFUL MOOD PLACES ====================
    {
        id: 'besant-nagar-beach',
        name: 'Elliot\'s Beach (Besant Nagar)',
        description: 'Chennai\'s favorite hangout beach! Cleaner and more vibrant than Marina with trendy cafes, food trucks, and a lively atmosphere perfect for fun times.',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.9995,
            lng: 80.2725,
            address: 'Elliot\'s Beach Road, Besant Nagar, Chennai 600090',
        },
        tags: ['joyful', 'solo', 'healing', 'calm'],
        modes: ['day', 'night'],
        rating: 4.6,
        safetyLevel: 'moderate',
        bestTime: '4:00 PM - 10:00 PM',
        features: ['Cafes', 'Food Trucks', 'Velankanni Church', 'Karl Schmidt Memorial'],
        nearby: { hospitals: 2.0, police: 0.8, petrol: 1.8 }
    },
    {
        id: 'express-avenue-mall',
        name: 'Express Avenue Mall',
        description: 'Chennai\'s premier shopping and entertainment destination with international brands, multiplex, gaming zones, and diverse food courts.',
        dayDescription: '🛍️ Beat the afternoon heat with air-conditioned shopping. Catch matinee shows and enjoy the expansive food court options.',
        nightDescription: '🌃 Late-night shopping, premium dining at rooftop restaurants, and vibrant nightlife at the pubs and lounges.',
        image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd329?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0595,
            lng: 80.2642,
            address: 'Express Avenue, Whites Road, Royapettah, Chennai 600014',
        },
        tags: ['joyful', 'adventure'],
        modes: ['day', 'night'],
        rating: 4.4,
        safetyLevel: 'high',
        bestTime: '10:00 AM - 10:00 PM',
        features: ['Shopping', 'Multiplex', 'Food Court', 'Gaming Zone'],
        dayFeatures: ['Matinee Shows', 'Shopping Sales', 'Food Court', 'Kids Zone'],
        nightFeatures: ['Late Night Movies', 'Rooftop Dining', 'Pubs & Lounges', 'Night Shopping'],
        nearby: { hospitals: 0.5, police: 0.3, petrol: 0.5 }
    },
    {
        id: 'phoenix-mall',
        name: 'Phoenix Marketcity',
        description: 'Massive entertainment hub with over 600 brands, India\'s largest atrium, bowling alley, and vibrant nightlife spots.',
        dayDescription: '🎳 Enjoy bowling, arcade games, and endless shopping options. Perfect for a fun-filled daytime outing.',
        nightDescription: '🍸 The mall transforms into a nightlife destination. Live music at lounges, late-night dining, and weekend party vibes.',
        image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.9917,
            lng: 80.2177,
            address: 'Phoenix Marketcity, Velachery, Chennai 600042',
        },
        tags: ['joyful', 'adventure'],
        modes: ['day', 'night'],
        rating: 4.5,
        safetyLevel: 'high',
        bestTime: '11:00 AM - 10:00 PM',
        features: ['Mega Mall', 'Bowling', 'Multiplex', 'Restaurants & Pubs'],
        dayFeatures: ['Bowling Alley', 'Shopping', 'Food Court', 'Arcade Games'],
        nightFeatures: ['Nightlife', 'Live Music', 'Premium Dining', 'Late Shows'],
        nearby: { hospitals: 1.5, police: 0.5, petrol: 0.8 }
    },
    {
        id: 'vgp-golden-beach',
        name: 'VGP Universal Kingdom',
        description: 'Chennai\'s largest amusement park with thrilling rides, water park, live shows, and beach access. Perfect for a day full of fun!',
        dayDescription: '🎢 Splash in the wave pool, scream on roller coasters, and enjoy live cultural shows. Ultimate daytime adventure awaits!',
        image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.9114,
            lng: 80.2537,
            address: 'ECR, Injambakkam, Chennai 600115',
        },
        tags: ['joyful', 'adventure'],
        modes: ['day'],
        rating: 4.2,
        safetyLevel: 'high',
        bestTime: '11:00 AM - 7:00 PM',
        features: ['Amusement Rides', 'Water Park', 'Snow Park', 'Beach'],
        dayFeatures: ['Water Slides', 'Roller Coasters', 'Wave Pool', 'Beach Access'],
        nearby: { hospitals: 3.0, police: 2.0, petrol: 1.5 }
    },
    {
        id: 'queensland-amusement',
        name: 'Queensland Amusement Park',
        description: 'Family-friendly amusement park with water slides, adventure rides, and entertainment shows. Great for group outings and celebrations.',
        dayDescription: '💦 Water rides and splash zones are the highlight! Perfect escape from Chennai\'s heat with family and friends.',
        image: 'https://images.unsplash.com/photo-1536768139911-e290a59011e4?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.1539,
            lng: 80.1072,
            address: 'Poonamallee High Road, Poonamallee, Chennai 600056',
        },
        tags: ['joyful', 'adventure'],
        modes: ['day'],
        rating: 4.0,
        safetyLevel: 'high',
        bestTime: '10:30 AM - 6:30 PM',
        features: ['Water Slides', 'Adventure Rides', 'Rain Dance', 'Party Halls'],
        nearby: { hospitals: 2.0, police: 1.5, petrol: 1.0 }
    },
    {
        id: 'marina-mall-omr',
        name: 'Marina Mall OMR',
        description: 'Modern entertainment mall on OMR with gaming arcades, trampoline park, bowling, and late-night dining options.',
        image: 'https://images.unsplash.com/photo-1511076857529-7b1d5f365287?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.8352,
            lng: 80.2259,
            address: 'OMR, Sholinganallur, Chennai 600119',
        },
        tags: ['joyful', 'adventure'],
        modes: ['day', 'night'],
        rating: 4.3,
        safetyLevel: 'high',
        bestTime: '10:00 AM - 11:00 PM',
        features: ['Gaming Arcade', 'Trampoline Park', 'Bowling', 'Food Court'],
        nearby: { hospitals: 1.5, police: 1.0, petrol: 0.5 }
    },

    // ==================== ADVENTURE MOOD PLACES ====================
    {
        id: 'guindy-national-park',
        name: 'Guindy National Park',
        description: 'One of India\'s smallest national parks but rich in wildlife including deer, blackbucks, and monkeys. Features snake park and children\'s park.',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0067,
            lng: 80.2206,
            address: 'Rangoon Road, Guindy, Chennai 600022',
        },
        tags: ['adventure', 'calm', 'solo'],
        modes: ['day'],
        rating: 4.2,
        safetyLevel: 'high',
        bestTime: '9:00 AM - 5:00 PM (Closed Tuesdays)',
        features: ['Wildlife', 'Snake Park', 'Children\'s Park', 'Nature Trails'],
        nearby: { hospitals: 0.8, police: 1.2, petrol: 1.0 }
    },
    {
        id: 'dakshinachitra',
        name: 'DakshinaChitra Heritage Museum',
        description: 'A living heritage museum showcasing authentic South Indian culture with traditional houses, craft demonstrations, and interactive workshops.',
        image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.8395,
            lng: 80.2464,
            address: 'East Coast Road, Muttukadu, Chennai 603112',
        },
        tags: ['adventure', 'spiritual', 'joyful'],
        modes: ['day'],
        rating: 4.7,
        safetyLevel: 'high',
        bestTime: '10:00 AM - 6:00 PM (Closed Tuesdays)',
        features: ['Heritage Homes', 'Craft Workshops', 'Live Performances', 'Art Gallery'],
        nearby: { hospitals: 5.0, police: 3.0, petrol: 1.0 }
    },
    {
        id: 'muttukadu-boating',
        name: 'Muttukadu Boat House',
        description: 'TTDC boating complex offering kayaking, speed boats, jet skiing, and pedal boats on the scenic Muttukadu backwaters.',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.8181,
            lng: 80.2418,
            address: 'ECR, Muttukadu, Chennai 603112',
        },
        tags: ['adventure', 'joyful'],
        modes: ['day'],
        rating: 4.1,
        safetyLevel: 'high',
        bestTime: '9:00 AM - 5:30 PM',
        features: ['Kayaking', 'Speed Boats', 'Jet Ski', 'Scenic Views'],
        nearby: { hospitals: 6.0, police: 3.0, petrol: 2.0 }
    },
    {
        id: 'crocodile-bank',
        name: 'Madras Crocodile Bank',
        description: 'India\'s largest reptile zoo with over 2,000 crocodiles, alligators, and other reptiles. Night visits offer a unique experience.',
        image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.7459,
            lng: 80.2506,
            address: 'ECR, Vadanemmeli, Chennai 603104',
        },
        tags: ['adventure', 'joyful'],
        modes: ['day'],
        rating: 4.3,
        safetyLevel: 'high',
        bestTime: '8:30 AM - 5:30 PM (Closed Mondays)',
        features: ['Crocodiles', 'Snake Venom Extraction', 'Turtles', 'Night Walks'],
        nearby: { hospitals: 8.0, police: 4.0, petrol: 2.0 }
    },
    {
        id: 'kovalam-beach-surfing',
        name: 'Kovalam Beach Surfing Point',
        description: 'Chennai\'s surfing hotspot! Learn to surf or enjoy water sports at this relatively uncrowded beach with professional instructors.',
        image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.7897,
            lng: 80.2541,
            address: 'Kovalam, ECR, Chennai 603112',
        },
        tags: ['adventure', 'joyful'],
        modes: ['day'],
        rating: 4.5,
        safetyLevel: 'moderate',
        bestTime: '6:00 AM - 10:00 AM or 4:00 PM - 6:00 PM',
        features: ['Surfing', 'Water Sports', 'Beach Cafes', 'Surfing Lessons'],
        nearby: { hospitals: 10.0, police: 5.0, petrol: 3.0 }
    },
    {
        id: 'ecr-night-drive',
        name: 'ECR Night Drive Experience',
        description: 'The scenic East Coast Road transforms into a magical drive at night with illuminated beach shacks, live music venues, and starlit ocean views.',
        image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.8500,
            lng: 80.2450,
            address: 'East Coast Road, Thiruvanmiyur to Mahabalipuram',
        },
        tags: ['adventure', 'joyful', 'solo'],
        modes: ['night'],
        rating: 4.6,
        safetyLevel: 'moderate',
        bestTime: '7:00 PM - 11:00 PM',
        features: ['Scenic Drive', 'Beach Shacks', 'Live Music', 'Seafood'],
        nearby: { hospitals: 5.0, police: 3.0, petrol: 2.0 }
    },

    // ==================== HEALING MOOD PLACES ====================
    {
        id: 'anna-nagar-tower-park',
        name: 'Anna Nagar Tower Park',
        description: 'A vast urban park with the iconic Anna Nagar Tower, jogging tracks, and peaceful green spaces perfect for morning walks and meditation.',
        image: 'https://images.unsplash.com/photo-1496947850313-7743325fa58c?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0858,
            lng: 80.2101,
            address: '2nd Avenue, Anna Nagar, Chennai 600040',
        },
        tags: ['healing', 'calm', 'solo'],
        modes: ['day'],
        rating: 4.3,
        safetyLevel: 'high',
        bestTime: '5:30 AM - 9:00 AM or 5:00 PM - 7:00 PM',
        features: ['Tower', 'Jogging Track', 'Gardens', 'Children\'s Play Area'],
        nearby: { hospitals: 0.5, police: 0.8, petrol: 0.5 }
    },
    {
        id: 'nageswara-rao-park',
        name: 'Nageswara Rao Park (Panagal Park)',
        description: 'Historic park in the heart of T. Nagar surrounded by trees and benches. A peaceful retreat amidst the busy shopping district.',
        dayDescription: '🌳 Morning walkers and yoga enthusiasts create positive energy. Escape the shopping crowds in this green haven.',
        nightDescription: '🌙 Evenly lit paths make for safe evening walks. Couples and families enjoy the cool night air.',
        image: 'https://images.unsplash.com/photo-1573408259889-e93e8acc4571?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0422,
            lng: 80.2340,
            address: 'T. Nagar, Chennai 600017',
        },
        tags: ['healing', 'calm', 'solo'],
        modes: ['day', 'night'],
        rating: 4.1,
        safetyLevel: 'high',
        bestTime: '5:00 AM - 9:00 PM',
        features: ['Historic Park', 'Walking Paths', 'Benches', 'Central Location'],
        dayFeatures: ['Morning Yoga', 'Tree Shade', 'Reading Spots', 'People Watching'],
        nightFeatures: ['Evening Stroll', 'Cool Breeze', 'Lit Pathways', 'Quiet Reflection'],
        nearby: { hospitals: 0.5, police: 0.3, petrol: 0.4 }
    },
    {
        id: 'chetpet-eco-park',
        name: 'Chetpet Eco Park',
        description: 'A restored lake ecosystem with floating fountains, walking tracks, and bird watching opportunities. Serene evenings with illuminated fountains.',
        dayDescription: '🦢 Watch migratory birds and enjoy the serene lake views. Perfect for morning meditation by the water.',
        nightDescription: '⛲ The floating fountains come alive with colored lights. A magical evening walk around the illuminated lake.',
        image: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0714,
            lng: 80.2381,
            address: 'Arundale Street, Chetpet, Chennai 600031',
        },
        tags: ['healing', 'calm', 'solo'],
        modes: ['day', 'night'],
        rating: 4.4,
        safetyLevel: 'high',
        bestTime: '5:30 AM - 9:00 PM (Fountains 7:00 PM)',
        features: ['Lake', 'Floating Fountains', 'Walking Track', 'Bird Watching'],
        dayFeatures: ['Bird Watching', 'Lake Views', 'Morning Walk', 'Photography'],
        nightFeatures: ['Fountain Light Show', 'Night Walk', 'Romantic Ambiance', 'Cool Breeze'],
        nearby: { hospitals: 1.0, police: 0.5, petrol: 0.8 }
    },
    {
        id: 'ayurveda-spa-mahabalipuram',
        name: 'Radisson Ayurvedic Spa',
        description: 'Authentic Ayurvedic treatments and spa therapies in a serene beach resort setting. Perfect for complete mental and physical rejuvenation.',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 12.6252,
            lng: 80.1845,
            address: 'Radisson Blu Resort, Mahabalipuram, Chennai 603104',
        },
        tags: ['healing', 'calm'],
        modes: ['day'],
        rating: 4.7,
        safetyLevel: 'high',
        bestTime: '9:00 AM - 8:00 PM',
        features: ['Ayurvedic Massage', 'Steam Bath', 'Yoga Sessions', 'Beach Access'],
        nearby: { hospitals: 5.0, police: 2.0, petrol: 1.5 }
    },
    {
        id: 'tholkappia-park',
        name: 'Tholkappia Poonga Eco Park',
        description: 'A 358-acre restored ecosystem along Adyar Creek with native plants, water bodies, and abundant birdlife. Chennai\'s green lung for nature healing.',
        image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0148,
            lng: 80.2598,
            address: 'Adyar Creek, Adyar, Chennai 600020',
        },
        tags: ['healing', 'calm', 'solo', 'adventure'],
        modes: ['day'],
        rating: 4.5,
        safetyLevel: 'high',
        bestTime: '6:00 AM - 10:00 AM or 4:00 PM - 6:00 PM',
        features: ['Wetland Ecosystem', 'Bird Sanctuary', 'Nature Trails', 'Creek Views'],
        nearby: { hospitals: 1.5, police: 1.0, petrol: 1.2 }
    },

    // ==================== SOLO MOOD PLACES ====================
    {
        id: 'govt-museum',
        name: 'Government Museum Chennai',
        description: 'The second oldest museum in India (1851) with remarkable archaeological collections. Wander through galleries of bronze sculptures and ancient artifacts alone.',
        image: 'https://images.unsplash.com/photo-1566054757965-8c4085344c96?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0732,
            lng: 80.2528,
            address: 'Pantheon Road, Egmore, Chennai 600008',
        },
        tags: ['solo', 'calm', 'spiritual'],
        modes: ['day'],
        rating: 4.4,
        safetyLevel: 'high',
        bestTime: '9:30 AM - 5:00 PM (Closed Fridays)',
        features: ['Bronze Gallery', 'Archaeology', 'Art Gallery', 'National Art Gallery'],
        nearby: { hospitals: 0.5, police: 0.8, petrol: 0.5 }
    },
    {
        id: 'connemara-library',
        name: 'Connemara Public Library',
        description: 'One of India\'s four National Depository Libraries with stunning Indo-Saracenic architecture. A paradise for bibliophiles and those seeking solitude.',
        image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0735,
            lng: 80.2545,
            address: 'Pantheon Road, Egmore, Chennai 600008',
        },
        tags: ['solo', 'calm'],
        modes: ['day'],
        rating: 4.6,
        safetyLevel: 'high',
        bestTime: '9:30 AM - 7:00 PM',
        features: ['Historic Library', 'Rare Books', 'Reading Halls', 'Architecture'],
        nearby: { hospitals: 0.5, police: 0.8, petrol: 0.5 }
    },
    {
        id: 'mylapore-cafe-hopping',
        name: 'Mylapore Cafe Trail',
        description: 'Explore charming heritage cafes and filter coffee shops in the cultural heart of Chennai. Perfect for solo reflection over authentic South Indian coffee.',
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0340,
            lng: 80.2690,
            address: 'North Mada Street, Mylapore, Chennai 600004',
        },
        tags: ['solo', 'calm', 'joyful'],
        modes: ['day', 'night'],
        rating: 4.5,
        safetyLevel: 'high',
        bestTime: '7:00 AM - 9:00 PM',
        features: ['Filter Coffee', 'Heritage Cafes', 'Street Food', 'Temple Views'],
        nearby: { hospitals: 1.0, police: 0.5, petrol: 1.0 }
    },
    {
        id: 'besant-nagar-ashram-beach',
        name: 'Ashtalakshmi Temple Beach Walk',
        description: 'A contemplative evening walk along the beach near the unique seaside Ashtalakshmi Temple. Watch the sunset while the temple bells chime.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0005,
            lng: 80.2733,
            address: 'Ashtalakshmi Temple, Besant Nagar, Chennai 600090',
        },
        tags: ['solo', 'spiritual', 'calm', 'healing'],
        modes: ['day', 'night'],
        rating: 4.4,
        safetyLevel: 'high',
        bestTime: '5:00 PM - 8:00 PM',
        features: ['Temple', 'Beach Walk', 'Sunset View', 'Peaceful'],
        nearby: { hospitals: 2.0, police: 1.0, petrol: 1.5 }
    },
    {
        id: 'light-house-beach-night',
        name: 'Light House Beach Night Walk',
        description: 'A safe, well-lit stretch of Marina Beach near the lighthouse. The beam from the lighthouse creates a mystical atmosphere for late-night solo walks.',
        image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0395,
            lng: 80.2790,
            address: 'Marina Beach, near Lighthouse, Chennai 600006',
        },
        tags: ['solo', 'calm'],
        modes: ['night'],
        rating: 4.3,
        safetyLevel: 'high',
        bestTime: '7:00 PM - 10:00 PM',
        features: ['Lighthouse', 'Night Walk', 'Well-Lit', 'Police Patrol'],
        nearby: { hospitals: 1.0, police: 0.3, petrol: 1.5 }
    },
    {
        id: 'writer-building-fort',
        name: 'Fort St. George Evening Walk',
        description: 'Walk through India\'s first English fortress built in 1644. The evening illumination of colonial buildings offers a unique solo historical journey.',
        image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0796,
            lng: 80.2873,
            address: 'Fort St. George, Chennai 600009',
        },
        tags: ['solo', 'adventure', 'calm'],
        modes: ['day', 'night'],
        rating: 4.5,
        safetyLevel: 'high',
        bestTime: '9:00 AM - 5:00 PM (Museum) or 6:00 PM - 9:00 PM (Walk)',
        features: ['Historic Fort', 'Museum', 'St. Mary\'s Church', 'Colonial Architecture'],
        nearby: { hospitals: 0.5, police: 0.1, petrol: 1.0 }
    },

    // ==================== ADDITIONAL NIGHT-SPECIFIC PLACES ====================
    {
        id: 'thousand-lights-mosque-night',
        name: 'Thousand Lights Mosque',
        description: 'One of India\'s largest mosques beautifully illuminated at night. The architecture and spiritual atmosphere are particularly serene after dark.',
        image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0593,
            lng: 80.2571,
            address: 'Peters Road, Thousand Lights, Chennai 600006',
        },
        tags: ['spiritual', 'calm', 'solo', 'healing'],
        modes: ['night'],
        rating: 4.6,
        safetyLevel: 'high',
        bestTime: '7:00 PM - 10:00 PM',
        features: ['Night Illumination', 'Architecture', 'Peaceful', 'Prayer Times'],
        nearby: { hospitals: 0.5, police: 0.5, petrol: 0.3 }
    },
    {
        id: 'savera-rooftop',
        name: 'Above Sea Level Rooftop Lounge',
        description: 'Chennai\'s popular rooftop destination with panoramic city views, live music, and sophisticated nightlife ambiance.',
        image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0555,
            lng: 80.2572,
            address: 'Hotel Savera, Dr. Radhakrishnan Salai, Chennai 600004',
        },
        tags: ['joyful', 'adventure'],
        modes: ['night'],
        rating: 4.4,
        safetyLevel: 'high',
        bestTime: '7:00 PM - 12:00 AM',
        features: ['City Views', 'Live Music', 'Cocktails', 'Rooftop'],
        nearby: { hospitals: 0.8, police: 0.5, petrol: 0.5 }
    },
    {
        id: 'harrington-road-night',
        name: 'Harrington Road Night Food Walk',
        description: 'Chennai\'s culinary strip comes alive at night with street food stalls, late-night eateries, and iconic restaurants offering diverse cuisines.',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0417,
            lng: 80.2477,
            address: 'Harrington Road, Chetpet, Chennai 600031',
        },
        tags: ['joyful', 'adventure', 'solo'],
        modes: ['night'],
        rating: 4.3,
        safetyLevel: 'moderate',
        bestTime: '8:00 PM - 12:00 AM',
        features: ['Street Food', 'Restaurants', 'Night Life', 'Diverse Cuisine'],
        nearby: { hospitals: 0.5, police: 0.5, petrol: 0.5 }
    },
    {
        id: 'marina-beach-night',
        name: 'Marina Beach Moonlight Walk',
        description: 'Experience Marina Beach in a different light - literally! The moonlit beach with fewer crowds offers a serene nighttime experience.',
        image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0489,
            lng: 80.2822,
            address: 'Marina Beach, Chennai 600001',
        },
        tags: ['calm', 'solo', 'healing'],
        modes: ['night'],
        rating: 4.4,
        safetyLevel: 'moderate',
        bestTime: '7:00 PM - 10:00 PM',
        features: ['Moonlit Beach', 'Cool Breeze', 'Less Crowded', 'Street Food'],
        nearby: { hospitals: 1.2, police: 0.5, petrol: 2.0 }
    },
    {
        id: 'kotturpuram-tree-park-evening',
        name: 'Kotturpuram Tree Park Evening',
        description: 'One of Chennai\'s newest eco-parks, perfect for evening jogs and sunset views. The park is well-lit making it safe for evening visits.',
        image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800',
        location: {
            lat: 13.0123,
            lng: 80.2432,
            address: 'River View Road, Kotturpuram, Chennai 600085',
        },
        tags: ['healing', 'calm', 'solo'],
        modes: ['day', 'night'],
        rating: 4.2,
        safetyLevel: 'high',
        bestTime: '5:00 AM - 8:00 PM',
        features: ['Jogging Track', 'Eco Park', 'River Views', 'Well-Lit'],
        nearby: { hospitals: 1.0, police: 1.0, petrol: 0.8 }
    }
];

export const HOTELS = [
    { id: 'leela-palace', name: 'The Leela Palace', location: { lat: 13.0163, lng: 80.2764 }, type: 'hotel', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop' },
    { id: 'itc-grand-chola', name: 'ITC Grand Chola', location: { lat: 13.0105, lng: 80.2206 }, type: 'hotel', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop' }
];

export const POLICE_STATIONS = [
    { id: 'marina-police', name: 'Marina Police Station', location: { lat: 13.0500, lng: 80.2824 }, type: 'police' },
    { id: 'mylapore-police', name: 'Mylapore Police Station', location: { lat: 13.0336, lng: 80.2698 }, type: 'police' }
];

export const HOSPITALS = [
    { id: 'apollo-hospital', name: 'Apollo Hospital', location: { lat: 13.0645, lng: 80.2514 }, type: 'hospital' },
    { id: 'govt-general-hospital', name: 'Govt General Hospital', location: { lat: 13.0817, lng: 80.2758 }, type: 'hospital' }
];
