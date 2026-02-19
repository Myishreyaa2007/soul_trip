package com.soultrip.controller;

import com.soultrip.model.Hotel;
import com.soultrip.service.OverpassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class HotelController {
    
    private final OverpassService placesService;
    
    /**
     * Search for nearby hotels
     */
    @GetMapping
    public ResponseEntity<List<Hotel>> searchHotels(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        List<Hotel> hotels = placesService.searchHotels(lat, lng, radius);
        return ResponseEntity.ok(hotels);
    }
}
