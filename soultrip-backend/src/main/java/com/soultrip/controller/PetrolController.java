package com.soultrip.controller;

import com.soultrip.model.PetrolStation;
import com.soultrip.service.OverpassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/petrol")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PetrolController {
    
    private final OverpassService placesService;
    
    /**
     * Search for nearby petrol stations
     */
    @GetMapping
    public ResponseEntity<List<PetrolStation>> searchPetrolStations(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        List<PetrolStation> stations = placesService.searchPetrolStations(lat, lng, radius);
        return ResponseEntity.ok(stations);
    }
}
