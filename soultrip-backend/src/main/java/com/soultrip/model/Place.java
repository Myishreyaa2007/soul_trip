package com.soultrip.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Place {
    private String id;
    private String placeId; // Google Place ID
    private String name;
    private String description;
    private String image;
    private String address;
    private Double latitude;
    private Double longitude;
    private Double rating;
    private Integer totalRatings;
    private String phoneNumber;
    private Boolean openNow;
    private String openingHours;
    private List<String> types;
    private List<String> tags; // calm, spiritual, joyful, etc.
    private List<String> modes; // day, night
    private String safetyLevel; // high, moderate, caution
    private String bestTime;
    private List<String> features;
    private Double distance; // in km from search point
    private NearbyServices nearby;
    private String priceLevel; // $, $$, $$$, $$$$
    private List<Photo> photos;
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class NearbyServices {
        private Double hospitalDistance;
        private Double policeDistance;
        private Double petrolDistance;
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Photo {
        private String url;
        private String attribution;
    }
}
