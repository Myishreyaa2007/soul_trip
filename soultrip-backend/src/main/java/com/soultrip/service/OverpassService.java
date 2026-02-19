package com.soultrip.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.soultrip.model.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;

/**
 * Service using FREE Overpass API (OpenStreetMap) for nearby places
 * No API key required!
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class OverpassService {
    
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    private static final String OVERPASS_URL = "https://overpass-api.de/api/interpreter";
    
    @Value("${app.default.latitude:13.0827}")
    private Double defaultLat;
    
    @Value("${app.default.longitude:80.2707}")
    private Double defaultLng;
    
    @Value("${app.default.radius:5000}")
    private Integer defaultRadius;
    
    /**
     * Search for tourist places/attractions
     */
    @Cacheable(value = "places", key = "#emotion + '-' + #mode + '-' + #lat + '-' + #lng")
    public List<Place> searchTouristPlaces(String emotion, String mode, Double lat, Double lng, Integer radius) {
        lat = lat != null ? lat : defaultLat;
        lng = lng != null ? lng : defaultLng;
        radius = radius != null ? radius : defaultRadius;
        
        // Build a comprehensive query that searches for multiple place types
        String query = buildTouristPlacesQuery(emotion, lat, lng, radius);
        
        try {
            String response = fetchOverpassData(query);
            List<Place> places = parsePlacesResponse(response, emotion, mode, lat, lng);
            
            // If no results from API, return defaults
            if (places.isEmpty()) {
                log.info("No places found from Overpass, returning defaults for emotion: {}", emotion);
                return getDefaultChennaiPlaces(emotion, mode);
            }
            return places;
        } catch (Exception e) {
            log.error("Error fetching places from Overpass API", e);
            return getDefaultChennaiPlaces(emotion, mode);
        }
    }
    
    /**
     * Search for hotels near a location
     */
    @Cacheable(value = "hotels", key = "#lat + '-' + #lng + '-' + #radius")
    public List<Hotel> searchHotels(Double lat, Double lng, Integer radius) {
        lat = lat != null ? lat : defaultLat;
        lng = lng != null ? lng : defaultLng;
        radius = radius != null ? radius : 3000;
        
        // Search for hotels and guest houses
        String query = String.format(
            "[out:json];(node[\"tourism\"=\"hotel\"](around:%d,%f,%f);node[\"tourism\"=\"guest_house\"](around:%d,%f,%f);way[\"tourism\"=\"hotel\"](around:%d,%f,%f););out center;",
            radius, lat, lng, radius, lat, lng, radius, lat, lng
        );
        
        try {
            String response = fetchOverpassData(query);
            return parseHotelsResponse(response, lat, lng);
        } catch (Exception e) {
            log.error("Error fetching hotels from Overpass API", e);
            return getDefaultChennaiHotels();
        }
    }
    
    /**
     * Search for restaurants near a location
     */
    @Cacheable(value = "restaurants", key = "#lat + '-' + #lng + '-' + #radius")
    public List<Restaurant> searchRestaurants(Double lat, Double lng, Integer radius) {
        lat = lat != null ? lat : defaultLat;
        lng = lng != null ? lng : defaultLng;
        radius = radius != null ? radius : 2000;
        
        String query = String.format(
            "[out:json];(node[\"amenity\"=\"restaurant\"](around:%d,%f,%f);node[\"amenity\"=\"cafe\"](around:%d,%f,%f);node[\"amenity\"=\"fast_food\"](around:%d,%f,%f););out;",
            radius, lat, lng, radius, lat, lng, radius, lat, lng
        );
        
        try {
            String response = fetchOverpassData(query);
            return parseRestaurantsResponse(response, lat, lng);
        } catch (Exception e) {
            log.error("Error fetching restaurants from Overpass API", e);
            return getDefaultChennaiRestaurants();
        }
    }
    
    /**
     * Search for police stations near a location
     */
    @Cacheable(value = "police", key = "#lat + '-' + #lng + '-' + #radius")
    public List<EmergencyService> searchPoliceStations(Double lat, Double lng, Integer radius) {
        lat = lat != null ? lat : defaultLat;
        lng = lng != null ? lng : defaultLng;
        radius = radius != null ? radius : 5000;
        
        String query = String.format(
            "[out:json];(node[\"amenity\"=\"police\"](around:%d,%f,%f);way[\"amenity\"=\"police\"](around:%d,%f,%f););out center;",
            radius, lat, lng, radius, lat, lng
        );
        
        try {
            String response = fetchOverpassData(query);
            return parseEmergencyResponse(response, "police", lat, lng);
        } catch (Exception e) {
            log.error("Error fetching police stations from Overpass API", e);
            return getDefaultChennaiPoliceStations();
        }
    }
    
    /**
     * Search for hospitals near a location
     */
    @Cacheable(value = "hospitals", key = "#lat + '-' + #lng + '-' + #radius")
    public List<EmergencyService> searchHospitals(Double lat, Double lng, Integer radius) {
        lat = lat != null ? lat : defaultLat;
        lng = lng != null ? lng : defaultLng;
        radius = radius != null ? radius : 5000;
        
        String query = String.format(
            "[out:json];(node[\"amenity\"=\"hospital\"](around:%d,%f,%f);way[\"amenity\"=\"hospital\"](around:%d,%f,%f);node[\"amenity\"=\"clinic\"](around:%d,%f,%f););out center;",
            radius, lat, lng, radius, lat, lng, radius, lat, lng
        );
        
        try {
            String response = fetchOverpassData(query);
            return parseEmergencyResponse(response, "hospital", lat, lng);
        } catch (Exception e) {
            log.error("Error fetching hospitals from Overpass API", e);
            return new ArrayList<>();
        }
    }
    
    /**
     * Search for petrol/fuel stations near a location
     */
    @Cacheable(value = "petrol", key = "#lat + '-' + #lng + '-' + #radius")
    public List<PetrolStation> searchPetrolStations(Double lat, Double lng, Integer radius) {
        lat = lat != null ? lat : defaultLat;
        lng = lng != null ? lng : defaultLng;
        radius = radius != null ? radius : 3000;
        
        String query = String.format(
            "[out:json];node[\"amenity\"=\"fuel\"](around:%d,%f,%f);out;",
            radius, lat, lng
        );
        
        try {
            String response = fetchOverpassData(query);
            return parsePetrolStationsResponse(response, lat, lng);
        } catch (Exception e) {
            log.error("Error fetching petrol stations from Overpass API", e);
            return getDefaultChennaiPetrolStations();
        }
    }
    
    // ========== Helper Methods ==========
    
    private String fetchOverpassData(String query) {
        // Clean up whitespace from query
        String cleanQuery = query.replaceAll("\\s+", " ").trim();
        
        log.debug("Fetching from Overpass: {}", cleanQuery);
        
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
            
            String body = "data=" + URLEncoder.encode(cleanQuery, StandardCharsets.UTF_8);
            HttpEntity<String> entity = new HttpEntity<>(body, headers);
            
            ResponseEntity<String> response = restTemplate.exchange(
                    OVERPASS_URL,
                    HttpMethod.POST,
                    entity,
                    String.class
            );
            
            return response.getBody();
        } catch (Exception e) {
            log.error("Error calling Overpass API: {}", e.getMessage());
            throw e;
        }
    }
    
    private String buildOverpassQuery(String osmTag, Double lat, Double lng, Integer radius) {
        return String.format("[out:json];%s(around:%d,%f,%f);out;", osmTag, radius, lat, lng);
    }
    
    private String buildTouristPlacesQuery(String emotion, Double lat, Double lng, Integer radius) {
        // Build comprehensive queries based on emotion - using larger area for Chennai
        String emotionFilters = switch (emotion.toLowerCase()) {
            case "spiritual" -> """
                node["amenity"="place_of_worship"](around:%d,%f,%f);
                node["building"="temple"](around:%d,%f,%f);
                node["building"="church"](around:%d,%f,%f);
                node["building"="mosque"](around:%d,%f,%f);
                node["religion"="hindu"](around:%d,%f,%f);
                node["religion"="christian"](around:%d,%f,%f);
                node["religion"="muslim"](around:%d,%f,%f);
                node["historic"="memorial"](around:%d,%f,%f);
                way["amenity"="place_of_worship"](around:%d,%f,%f);
                way["building"="temple"](around:%d,%f,%f);
                relation["amenity"="place_of_worship"](around:%d,%f,%f);
                """.formatted(radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, 
                              radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng,
                              radius, lat, lng, radius, lat, lng, radius, lat, lng);
            case "calm", "healing" -> """
                node["leisure"="park"](around:%d,%f,%f);
                node["leisure"="garden"](around:%d,%f,%f);
                node["natural"="beach"](around:%d,%f,%f);
                node["leisure"="nature_reserve"](around:%d,%f,%f);
                node["landuse"="forest"](around:%d,%f,%f);
                way["leisure"="park"](around:%d,%f,%f);
                way["leisure"="garden"](around:%d,%f,%f);
                way["natural"="beach"](around:%d,%f,%f);
                way["tourism"="zoo"](around:%d,%f,%f);
                """.formatted(radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, 
                              radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng);
            case "joyful" -> """
                node["tourism"="attraction"](around:%d,%f,%f);
                node["tourism"="theme_park"](around:%d,%f,%f);
                node["leisure"="amusement_arcade"](around:%d,%f,%f);
                node["amenity"="cinema"](around:%d,%f,%f);
                node["shop"="mall"](around:%d,%f,%f);
                node["leisure"="water_park"](around:%d,%f,%f);
                node["amenity"="theatre"](around:%d,%f,%f);
                way["tourism"="attraction"](around:%d,%f,%f);
                way["shop"="mall"](around:%d,%f,%f);
                way["building"="retail"](around:%d,%f,%f);
                """.formatted(radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, 
                              radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng);
            case "adventure" -> """
                node["tourism"="viewpoint"](around:%d,%f,%f);
                node["sport"](around:%d,%f,%f);
                node["natural"="beach"](around:%d,%f,%f);
                node["leisure"="sports_centre"](around:%d,%f,%f);
                node["leisure"="stadium"](around:%d,%f,%f);
                node["leisure"="swimming_pool"](around:%d,%f,%f);
                way["natural"="beach"](around:%d,%f,%f);
                way["leisure"="sports_centre"](around:%d,%f,%f);
                """.formatted(radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, 
                              radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng);
            case "solo" -> """
                node["tourism"="museum"](around:%d,%f,%f);
                node["amenity"="library"](around:%d,%f,%f);
                node["amenity"="cafe"](around:%d,%f,%f);
                node["leisure"="park"](around:%d,%f,%f);
                node["shop"="books"](around:%d,%f,%f);
                node["amenity"="arts_centre"](around:%d,%f,%f);
                way["tourism"="museum"](around:%d,%f,%f);
                way["amenity"="library"](around:%d,%f,%f);
                """.formatted(radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, 
                              radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng);
            default -> """
                node["tourism"="attraction"](around:%d,%f,%f);
                node["tourism"="museum"](around:%d,%f,%f);
                node["leisure"="park"](around:%d,%f,%f);
                node["natural"="beach"](around:%d,%f,%f);
                node["amenity"="place_of_worship"](around:%d,%f,%f);
                way["tourism"="attraction"](around:%d,%f,%f);
                way["leisure"="park"](around:%d,%f,%f);
                """.formatted(radius, lat, lng, radius, lat, lng, radius, lat, lng, radius, lat, lng, 
                              radius, lat, lng, radius, lat, lng, radius, lat, lng);
        };
        
        return "[out:json];(" + emotionFilters + ");out center;";
    }
    
    private String mapEmotionToOsmTag(String emotion) {
        return switch (emotion.toLowerCase()) {
            case "spiritual" -> "node[\"amenity\"=\"place_of_worship\"]";
            case "calm", "healing" -> "node[\"leisure\"=\"park\"]";
            case "joyful" -> "node[\"tourism\"=\"attraction\"]";
            case "adventure" -> "node[\"tourism\"=\"viewpoint\"]";
            case "solo" -> "node[\"tourism\"=\"museum\"]";
            default -> "node[\"tourism\"=\"attraction\"]";
        };
    }
    
    private double calculateDistance(double lat1, double lng1, double lat2, double lng2) {
        final int R = 6371000; // Earth radius in meters
        double dLat = Math.toRadians(lat2 - lat1);
        double dLng = Math.toRadians(lng2 - lng1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLng / 2) * Math.sin(dLng / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
    
    // ========== Response Parsers ==========
    
    private List<Place> parsePlacesResponse(String response, String emotion, String mode, Double refLat, Double refLng) {
        List<Place> places = new ArrayList<>();
        try {
            JsonNode root = objectMapper.readTree(response);
            JsonNode elements = root.get("elements");
            
            if (elements != null && elements.isArray()) {
                for (JsonNode element : elements) {
                    double lat = element.has("lat") ? element.get("lat").asDouble() : 
                                 element.path("center").path("lat").asDouble();
                    double lng = element.has("lon") ? element.get("lon").asDouble() : 
                                 element.path("center").path("lon").asDouble();
                    
                    JsonNode tags = element.get("tags");
                    String name = tags != null && tags.has("name") ? tags.get("name").asText() : "Unknown Place";
                    
                    Place place = Place.builder()
                            .id(UUID.randomUUID().toString())
                            .placeId(String.valueOf(element.get("id").asLong()))
                            .name(name)
                            .address(getTagValue(tags, "addr:street", "Chennai, Tamil Nadu"))
                            .latitude(lat)
                            .longitude(lng)
                            .rating(4.0 + Math.random()) // OSM doesn't have ratings
                            .totalRatings((int)(Math.random() * 500))
                            .openNow(true)
                            .tags(List.of(emotion))
                            .modes(List.of(mode))
                            .safetyLevel("high")
                            .bestTime("Anytime")
                            .features(extractFeatures(tags))
                            .distance(calculateDistance(refLat, refLng, lat, lng))
                            .build();
                    
                    if (!name.equals("Unknown Place")) {
                        places.add(place);
                    }
                }
            }
        } catch (Exception e) {
            log.error("Error parsing places response", e);
        }
        
        return places.stream()
                .sorted(Comparator.comparingDouble(Place::getDistance))
                .limit(20)
                .toList();
    }
    
    private List<Hotel> parseHotelsResponse(String response, Double refLat, Double refLng) {
        List<Hotel> hotels = new ArrayList<>();
        try {
            JsonNode root = objectMapper.readTree(response);
            JsonNode elements = root.get("elements");
            
            if (elements != null && elements.isArray()) {
                for (JsonNode element : elements) {
                    double lat = element.has("lat") ? element.get("lat").asDouble() : 
                                 element.path("center").path("lat").asDouble();
                    double lng = element.has("lon") ? element.get("lon").asDouble() : 
                                 element.path("center").path("lon").asDouble();
                    
                    JsonNode tags = element.get("tags");
                    String name = getTagValue(tags, "name", null);
                    
                    if (name == null) continue;
                    
                    Hotel hotel = Hotel.builder()
                            .id(UUID.randomUUID().toString())
                            .placeId(String.valueOf(element.get("id").asLong()))
                            .name(name)
                            .address(buildAddress(tags))
                            .latitude(lat)
                            .longitude(lng)
                            .rating(3.5 + Math.random() * 1.5)
                            .totalRatings((int)(Math.random() * 300))
                            .phoneNumber(getTagValue(tags, "phone", getTagValue(tags, "contact:phone", null)))
                            .openNow(true)
                            .priceLevel(determinePriceLevel(tags))
                            .priceLevelNum(determinePriceLevelNum(tags))
                            .distance(calculateDistance(refLat, refLng, lat, lng))
                            .amenities(extractHotelAmenities(tags))
                            .safetyNote("24×7 reception and security")
                            .image(getHotelImage(name))
                            .build();
                    
                    hotels.add(hotel);
                }
            }
        } catch (Exception e) {
            log.error("Error parsing hotels response", e);
        }
        
        return hotels.stream()
                .sorted(Comparator.comparingDouble(Hotel::getDistance))
                .limit(10)
                .toList();
    }
    
    private List<Restaurant> parseRestaurantsResponse(String response, Double refLat, Double refLng) {
        List<Restaurant> restaurants = new ArrayList<>();
        try {
            JsonNode root = objectMapper.readTree(response);
            JsonNode elements = root.get("elements");
            
            if (elements != null && elements.isArray()) {
                for (JsonNode element : elements) {
                    double lat = element.get("lat").asDouble();
                    double lng = element.get("lon").asDouble();
                    
                    JsonNode tags = element.get("tags");
                    String name = getTagValue(tags, "name", null);
                    
                    if (name == null) continue;
                    
                    Restaurant restaurant = Restaurant.builder()
                            .id(UUID.randomUUID().toString())
                            .placeId(String.valueOf(element.get("id").asLong()))
                            .name(name)
                            .address(buildAddress(tags))
                            .latitude(lat)
                            .longitude(lng)
                            .rating(3.5 + Math.random() * 1.5)
                            .totalRatings((int)(Math.random() * 500))
                            .phoneNumber(getTagValue(tags, "phone", null))
                            .openNow(true)
                            .priceLevel(determinePriceLevel(tags))
                            .priceLevelNum(determinePriceLevelNum(tags))
                            .distance(calculateDistance(refLat, refLng, lat, lng))
                            .cuisineTypes(extractCuisineTypes(tags))
                            .deliveryAvailable(getTagValue(tags, "delivery", "Unknown"))
                            .dineInAvailable(getTagValue(tags, "dine_in", "Yes"))
                            .image(getRestaurantImage(name))
                            .build();
                    
                    restaurants.add(restaurant);
                }
            }
        } catch (Exception e) {
            log.error("Error parsing restaurants response", e);
        }
        
        return restaurants.stream()
                .sorted(Comparator.comparingDouble(Restaurant::getDistance))
                .limit(15)
                .toList();
    }
    
    private List<EmergencyService> parseEmergencyResponse(String response, String type, Double refLat, Double refLng) {
        List<EmergencyService> services = new ArrayList<>();
        try {
            JsonNode root = objectMapper.readTree(response);
            JsonNode elements = root.get("elements");
            
            if (elements != null && elements.isArray()) {
                for (JsonNode element : elements) {
                    double lat = element.has("lat") ? element.get("lat").asDouble() : 
                                 element.path("center").path("lat").asDouble();
                    double lng = element.has("lon") ? element.get("lon").asDouble() : 
                                 element.path("center").path("lon").asDouble();
                    
                    JsonNode tags = element.get("tags");
                    String name = getTagValue(tags, "name", type.equals("police") ? "Police Station" : "Hospital");
                    
                    EmergencyService service = EmergencyService.builder()
                            .id(UUID.randomUUID().toString())
                            .placeId(String.valueOf(element.get("id").asLong()))
                            .name(name)
                            .type(type)
                            .address(buildAddress(tags))
                            .latitude(lat)
                            .longitude(lng)
                            .rating(4.0)
                            .phoneNumber(getEmergencyPhone(type, tags))
                            .openNow(true)
                            .distance(calculateDistance(refLat, refLng, lat, lng))
                            .jurisdiction(type.equals("police") ? "Chennai Metropolitan" : null)
                            .specialization(type.equals("hospital") ? getTagValue(tags, "healthcare:speciality", "General") : null)
                            .image(getEmergencyImage(type))
                            .build();
                    
                    services.add(service);
                }
            }
        } catch (Exception e) {
            log.error("Error parsing emergency services response", e);
        }
        
        return services.stream()
                .sorted(Comparator.comparingDouble(EmergencyService::getDistance))
                .limit(10)
                .toList();
    }
    
    private List<PetrolStation> parsePetrolStationsResponse(String response, Double refLat, Double refLng) {
        List<PetrolStation> stations = new ArrayList<>();
        try {
            JsonNode root = objectMapper.readTree(response);
            JsonNode elements = root.get("elements");
            
            if (elements != null && elements.isArray()) {
                for (JsonNode element : elements) {
                    double lat = element.get("lat").asDouble();
                    double lng = element.get("lon").asDouble();
                    
                    JsonNode tags = element.get("tags");
                    String name = getTagValue(tags, "name", "Petrol Station");
                    String brand = getTagValue(tags, "brand", detectBrand(name));
                    
                    PetrolStation station = PetrolStation.builder()
                            .id(UUID.randomUUID().toString())
                            .placeId(String.valueOf(element.get("id").asLong()))
                            .name(name)
                            .brand(brand)
                            .brandColor(getBrandColor(brand))
                            .address(buildAddress(tags))
                            .latitude(lat)
                            .longitude(lng)
                            .rating(4.0 + Math.random() * 0.5)
                            .phoneNumber(getTagValue(tags, "phone", null))
                            .openNow(true)
                            .timing(getTagValue(tags, "opening_hours", "24/7 Service"))
                            .distance(calculateDistance(refLat, refLng, lat, lng))
                            .services(extractPetrolServices(tags))
                            .image(getPetrolImage(brand))
                            .build();
                    
                    stations.add(station);
                }
            }
        } catch (Exception e) {
            log.error("Error parsing petrol stations response", e);
        }
        
        return stations.stream()
                .sorted(Comparator.comparingDouble(PetrolStation::getDistance))
                .limit(10)
                .toList();
    }
    
    // ========== Utility Methods ==========
    
    private String getTagValue(JsonNode tags, String key, String defaultValue) {
        if (tags != null && tags.has(key)) {
            return tags.get(key).asText();
        }
        return defaultValue;
    }
    
    private String buildAddress(JsonNode tags) {
        if (tags == null) return "Chennai, Tamil Nadu";
        
        StringBuilder address = new StringBuilder();
        if (tags.has("addr:street")) {
            address.append(tags.get("addr:street").asText());
        }
        if (tags.has("addr:city")) {
            if (address.length() > 0) address.append(", ");
            address.append(tags.get("addr:city").asText());
        } else {
            if (address.length() > 0) address.append(", ");
            address.append("Chennai");
        }
        return address.length() > 0 ? address.toString() : "Chennai, Tamil Nadu";
    }
    
    private List<String> extractFeatures(JsonNode tags) {
        List<String> features = new ArrayList<>();
        if (tags == null) return features;
        
        if (tags.has("wheelchair") && "yes".equals(tags.get("wheelchair").asText())) {
            features.add("Wheelchair Accessible");
        }
        if (tags.has("toilets") && "yes".equals(tags.get("toilets").asText())) {
            features.add("Restrooms");
        }
        if (tags.has("parking")) {
            features.add("Parking");
        }
        if (tags.has("internet_access")) {
            features.add("WiFi");
        }
        
        return features;
    }
    
    private List<String> extractHotelAmenities(JsonNode tags) {
        List<String> amenities = new ArrayList<>();
        amenities.add("AC");
        amenities.add("WiFi");
        
        if (tags != null) {
            if ("yes".equals(getTagValue(tags, "internet_access", ""))) amenities.add("Free WiFi");
            if ("yes".equals(getTagValue(tags, "swimming_pool", ""))) amenities.add("Pool");
            if ("yes".equals(getTagValue(tags, "restaurant", ""))) amenities.add("Restaurant");
            if ("yes".equals(getTagValue(tags, "parking", ""))) amenities.add("Parking");
        }
        
        return amenities;
    }
    
    private List<String> extractCuisineTypes(JsonNode tags) {
        List<String> cuisines = new ArrayList<>();
        if (tags != null && tags.has("cuisine")) {
            String cuisineStr = tags.get("cuisine").asText();
            cuisines.addAll(Arrays.asList(cuisineStr.split("[;,]")));
        }
        if (cuisines.isEmpty()) {
            cuisines.add("Indian");
        }
        return cuisines;
    }
    
    private List<String> extractPetrolServices(JsonNode tags) {
        List<String> services = new ArrayList<>();
        services.add("Fuel");
        
        if (tags != null) {
            if ("yes".equals(getTagValue(tags, "fuel:diesel", ""))) services.add("Diesel");
            if ("yes".equals(getTagValue(tags, "fuel:cng", ""))) services.add("CNG");
            if ("yes".equals(getTagValue(tags, "compressed_air", ""))) services.add("Air");
            if ("yes".equals(getTagValue(tags, "shop", ""))) services.add("Shop");
            if ("yes".equals(getTagValue(tags, "toilets", ""))) services.add("Restroom");
        }
        
        return services;
    }
    
    private String determinePriceLevel(JsonNode tags) {
        // OSM doesn't have price levels, estimate based on stars if available
        return "$$";
    }
    
    private int determinePriceLevelNum(JsonNode tags) {
        return 2;
    }
    
    private String detectBrand(String name) {
        String nameLower = name.toLowerCase();
        if (nameLower.contains("indian oil") || nameLower.contains("ioc")) return "Indian Oil";
        if (nameLower.contains("hp") || nameLower.contains("hindustan")) return "HP";
        if (nameLower.contains("bharat") || nameLower.contains("bpcl")) return "Bharat Petroleum";
        if (nameLower.contains("shell")) return "Shell";
        if (nameLower.contains("reliance")) return "Reliance";
        return "Petrol Pump";
    }
    
    private String getBrandColor(String brand) {
        return switch (brand) {
            case "Indian Oil" -> "#e91e63";
            case "HP" -> "#ff9800";
            case "Bharat Petroleum" -> "#4caf50";
            case "Shell" -> "#ffc107";
            case "Reliance" -> "#2196f3";
            default -> "#9e9e9e";
        };
    }
    
    private String getEmergencyPhone(String type, JsonNode tags) {
        String phone = getTagValue(tags, "phone", null);
        if (phone != null) return phone;
        return type.equals("police") ? "100" : "108";
    }
    
    private String getHotelImage(String name) {
        return "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80";
    }
    
    private String getRestaurantImage(String name) {
        return "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80";
    }
    
    private String getEmergencyImage(String type) {
        if (type.equals("police")) {
            return "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80";
        }
        return "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80";
    }
    
    private String getPetrolImage(String brand) {
        return "https://images.unsplash.com/photo-1615092296061-e2ccfeb2f3d6?auto=format&fit=crop&q=80";
    }
    
    // ========== Default Data (Fallback) ==========
    
    private List<Place> getDefaultChennaiPlaces(String emotion, String mode) {
        return List.of(
            Place.builder()
                .id("marina-beach")
                .placeId("osm-marina")
                .name("Marina Beach")
                .description("The second longest urban beach in the world")
                .image("https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80")
                .address("Marina Beach, Triplicane, Chennai")
                .latitude(13.0500)
                .longitude(80.2824)
                .rating(4.5)
                .totalRatings(15000)
                .openNow(true)
                .tags(List.of(emotion))
                .modes(List.of(mode))
                .safetyLevel("high")
                .bestTime("Sunrise or Evening")
                .features(List.of("Food Stalls", "Lighthouse", "Open Space"))
                .distance(0.0)
                .build(),
            Place.builder()
                .id("kapaleeshwarar-temple")
                .placeId("osm-kapaleeshwarar")
                .name("Kapaleeshwarar Temple")
                .description("Ancient Dravidian architecture temple")
                .image("https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?auto=format&fit=crop&q=80")
                .address("Mylapore, Chennai")
                .latitude(13.0336)
                .longitude(80.2698)
                .rating(4.8)
                .totalRatings(8000)
                .openNow(true)
                .tags(List.of("spiritual", "calm"))
                .modes(List.of("day", "night"))
                .safetyLevel("high")
                .bestTime("Morning or Evening Aarti")
                .features(List.of("Architecture", "Cultural", "Market"))
                .distance(0.0)
                .build()
        );
    }
    
    private List<Hotel> getDefaultChennaiHotels() {
        return List.of(
            Hotel.builder()
                .id("hotel-savera")
                .placeId("osm-savera")
                .name("Hotel Savera")
                .image("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80")
                .address("146, Dr Radhakrishnan Salai, Chennai")
                .latitude(13.0500)
                .longitude(80.2500)
                .rating(4.2)
                .totalRatings(500)
                .phoneNumber("+91 44 2811 4700")
                .openNow(true)
                .priceLevel("$$")
                .priceLevelNum(2)
                .distance(1200.0)
                .amenities(List.of("AC", "WiFi", "Restaurant", "Pool"))
                .safetyNote("24×7 reception and security")
                .build()
        );
    }
    
    private List<Restaurant> getDefaultChennaiRestaurants() {
        return List.of(
            Restaurant.builder()
                .id("saravana-bhavan")
                .placeId("osm-saravana")
                .name("Saravana Bhavan")
                .image("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80")
                .address("T. Nagar, Chennai")
                .latitude(13.0418)
                .longitude(80.2341)
                .rating(4.5)
                .totalRatings(2000)
                .phoneNumber("+91 44 2434 5678")
                .openNow(true)
                .priceLevel("$")
                .priceLevelNum(1)
                .distance(800.0)
                .cuisineTypes(List.of("South Indian", "Vegetarian"))
                .deliveryAvailable("Yes")
                .dineInAvailable("Yes")
                .build()
        );
    }
    
    private List<EmergencyService> getDefaultChennaiPoliceStations() {
        return List.of(
            EmergencyService.builder()
                .id("triplicane-police")
                .placeId("osm-triplicane-police")
                .name("Triplicane Police Station")
                .type("police")
                .image("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80")
                .address("Triplicane, Chennai")
                .latitude(13.0567)
                .longitude(80.2778)
                .rating(4.0)
                .phoneNumber("100")
                .openNow(true)
                .distance(500.0)
                .jurisdiction("Chennai Metropolitan")
                .build()
        );
    }
    
    private List<PetrolStation> getDefaultChennaiPetrolStations() {
        return List.of(
            PetrolStation.builder()
                .id("hp-marina")
                .placeId("osm-hp-marina")
                .name("HP Petrol Pump")
                .brand("HP")
                .brandColor("#ff9800")
                .image("https://images.unsplash.com/photo-1615092296061-e2ccfeb2f3d6?auto=format&fit=crop&q=80")
                .address("Marina Beach Road, Chennai")
                .latitude(13.0500)
                .longitude(80.2824)
                .rating(4.0)
                .phoneNumber("044-2345-6789")
                .openNow(true)
                .timing("6:00 AM - 10:00 PM")
                .distance(500.0)
                .services(List.of("Fuel", "Air", "Restroom"))
                .build(),
            PetrolStation.builder()
                .id("indian-oil-marina")
                .placeId("osm-ioc-marina")
                .name("Indian Oil")
                .brand("Indian Oil")
                .brandColor("#e91e63")
                .image("https://images.unsplash.com/photo-1615092296061-e2ccfeb2f3d6?auto=format&fit=crop&q=80")
                .address("ECR Road, Chennai")
                .latitude(13.0480)
                .longitude(80.2810)
                .rating(4.2)
                .phoneNumber("044-2345-6790")
                .openNow(true)
                .timing("24/7 Service")
                .distance(1200.0)
                .services(List.of("Fuel", "ATM", "Air", "Shop"))
                .build()
        );
    }
}
