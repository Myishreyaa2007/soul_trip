package com.soultrip.controller;

import com.soultrip.model.Place;
import com.soultrip.service.OverpassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/places")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PlaceController {
    
    private final OverpassService placesService;
    
    /**
     * Search for tourist places based on emotion, mode, and location
     */
    @GetMapping("/search")
    public ResponseEntity<List<Place>> searchPlaces(
            @RequestParam(defaultValue = "calm") String emotion,
            @RequestParam(defaultValue = "day") String mode,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        List<Place> places = placesService.searchTouristPlaces(emotion, mode, lat, lng, radius);
        return ResponseEntity.ok(places);
    }
    
    /**
     * Get place details by ID
     * Note: Overpass API doesn't support direct place lookups,
     * so this returns a basic response
     */
    @GetMapping("/{placeId}")
    public ResponseEntity<Place> getPlaceDetails(@PathVariable String placeId) {
        // For OSM, we would need to query by node ID
        // For now, return not found as we don't cache individual places
        return ResponseEntity.notFound().build();
    }
}
