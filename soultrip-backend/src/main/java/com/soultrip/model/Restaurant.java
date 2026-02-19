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
public class Restaurant {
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
    private String openingHours;
    private String priceLevel;
    private Integer priceLevelNum;
    private Double distance;
    private List<String> cuisineTypes;
    private String deliveryAvailable;
    private String dineInAvailable;
    private List<String> photos;
}
