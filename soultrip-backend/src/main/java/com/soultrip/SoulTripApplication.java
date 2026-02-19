package com.soultrip;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class SoulTripApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(SoulTripApplication.class, args);
    }
}
