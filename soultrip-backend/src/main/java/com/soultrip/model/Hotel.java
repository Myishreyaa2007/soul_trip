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
public class Hotel {
    private String id;
    private String placeId;
    private String name;
    private String image;
    private String address;
    private Double latitude;
    private Double longitude;
    private Double rating;
    private Integer totalRatings;
    private String phoneNumber;
    private Boolean openNow;
    private String priceLevel; // ₹, ₹₹, ₹₹₹, ₹₹₹₹
    private Integer priceLevelNum; // 1-4
    private Double distance; // distance from reference point in km
    private List<String> amenities;
    private String safetyNote;
    private List<String> photos;
}
