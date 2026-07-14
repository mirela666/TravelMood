package com.travelmood.travelmood_backend.entity;

import jakarta.persistence.Embeddable;

@Embeddable
public class PhotoSpot {

    private String name;

    private String imageUrl;

    public PhotoSpot() {
    }

    public PhotoSpot(String name, String imageUrl) {
        this.name = name;
        this.imageUrl = imageUrl;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}