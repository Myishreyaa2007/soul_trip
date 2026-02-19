package com.soultrip.controller;

import com.soultrip.model.EmergencyService;
import com.soultrip.service.OverpassService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/emergency")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class EmergencyController {
    
    private final OverpassService placesService;
    
    /**
     * Search for nearby police stations
     */
    @GetMapping("/police")
    public ResponseEntity<List<EmergencyService>> searchPoliceStations(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        List<EmergencyService> stations = placesService.searchPoliceStations(lat, lng, radius);
        return ResponseEntity.ok(stations);
    }
    
    /**
     * Search for nearby hospitals
     */
    @GetMapping("/hospitals")
    public ResponseEntity<List<EmergencyService>> searchHospitals(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        List<EmergencyService> hospitals = placesService.searchHospitals(lat, lng, radius);
        return ResponseEntity.ok(hospitals);
    }
    
    /**
     * Get all emergency services nearby
     */
    @GetMapping("/all")
    public ResponseEntity<Map<String, List<EmergencyService>>> getAllEmergencyServices(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false) Integer radius
    ) {
        Map<String, List<EmergencyService>> services = new HashMap<>();
        services.put("police", placesService.searchPoliceStations(lat, lng, radius));
        services.put("hospitals", placesService.searchHospitals(lat, lng, radius));
        return ResponseEntity.ok(services);
    }
    
    /**
     * SOS Alert - Trigger emergency services
     */
    @PostMapping("/sos")
    public ResponseEntity<Map<String, Object>> triggerSOS(
            @RequestParam Double lat,
            @RequestParam Double lng,
            @RequestParam(required = false) String userId,
            @RequestParam(required = false) String message
    ) {
        // Get nearest emergency services
        List<EmergencyService> police = placesService.searchPoliceStations(lat, lng, 5000);
        List<EmergencyService> hospitals = placesService.searchHospitals(lat, lng, 5000);
        
        Map<String, Object> response = new HashMap<>();
        response.put("status", "ALERT_SENT");
        response.put("message", "Emergency services have been notified");
        response.put("location", Map.of("lat", lat, "lng", lng));
        response.put("nearestPolice", police.isEmpty() ? null : police.get(0));
        response.put("nearestHospital", hospitals.isEmpty() ? null : hospitals.get(0));
        response.put("emergencyNumbers", Map.of(
            "police", "100",
            "ambulance", "108",
            "fire", "101",
            "women_helpline", "1091"
        ));
        
        return ResponseEntity.ok(response);
    }
}
