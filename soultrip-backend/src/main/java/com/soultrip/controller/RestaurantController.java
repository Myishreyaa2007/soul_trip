package com.soultrip.controller;

import com.soultrip.model.Restaurant;
import com.soultrip.service.OverpassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class RestaurantController {
    
    private final OverpassService placesService;
    
    /**
     * Search for nearby restaurants
     */
    @GetMapping
    public ResponseEntity<List<Restaurant>> searchRestaurants(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        List<Restaurant> restaurants = placesService.searchRestaurants(lat, lng, radius);
        return ResponseEntity.ok(restaurants);
    }
}
