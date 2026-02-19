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
public class PetrolStation {
    private String id;
    private String placeId;
    private String name;
    private String brand;
    private String brandColor;
    private String image;
    private String address;
    private Double latitude;
    private Double longitude;
    private Double rating;
    private String phoneNumber;
    private Boolean openNow;
    private String timing;
    private Double distance;
    private List<String> services; // Fuel, Air, ATM, Restroom, CNG, etc.
}
