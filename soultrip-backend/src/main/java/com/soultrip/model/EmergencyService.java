package com.soultrip.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmergencyService {
    private String id;
    private String placeId;
    private String name;
    private String type; // police, hospital, fire_station
    private String image;
    private String address;
    private Double latitude;
    private Double longitude;
    private Double rating;
    private String phoneNumber;
    private Boolean openNow;
    private Double distance;
    private String jurisdiction; // for police
    private String specialization; // for hospitals
}
