package com.travelmood.travelmood_backend.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "cities")
public class City {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String country;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String shortTagline;

    private String budgetStyle;

    private Integer averageBudget;

    @Column(length = 1000)
    private String imageUrl;

    private String weatherInfo;

    private String bestTimeToVisit;

    private String recommendedStay;

    @ElementCollection
    @CollectionTable(
            name = "city_must_visit",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "place")
    private List<String> mustVisit = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_best_for",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "tag")
    private List<String> bestFor = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_group_types",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "group_type")
    private List<String> groupTypes = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_seasons",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "season")
    private List<String> seasons = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_photo_spots",
            joinColumns = @JoinColumn(name = "city_id")
    )
    private List<PhotoSpot> photoSpots = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_top_attractions",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "attraction")
    private List<String> topAttractions = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_best_cafes",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "cafe")
    private List<String> bestCafes = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_best_restaurants",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "restaurant")
    private List<String> bestRestaurants = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_local_foods",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "food")
    private List<String> localFoods = new ArrayList<>();

    @ElementCollection
    @CollectionTable(
            name = "city_travel_tips",
            joinColumns = @JoinColumn(name = "city_id")
    )
    @Column(name = "tip", length = 1000)
    private List<String> travelTips = new ArrayList<>();

    public City() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getShortTagline() {
        return shortTagline;
    }

    public void setShortTagline(String shortTagline) {
        this.shortTagline = shortTagline;
    }

    public String getBudgetStyle() {
        return budgetStyle;
    }

    public void setBudgetStyle(String budgetStyle) {
        this.budgetStyle = budgetStyle;
    }

    public Integer getAverageBudget() {
        return averageBudget;
    }

    public void setAverageBudget(Integer averageBudget) {
        this.averageBudget = averageBudget;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getWeatherInfo() {
        return weatherInfo;
    }

    public void setWeatherInfo(String weatherInfo) {
        this.weatherInfo = weatherInfo;
    }

    public String getBestTimeToVisit() {
        return bestTimeToVisit;
    }

    public void setBestTimeToVisit(String bestTimeToVisit) {
        this.bestTimeToVisit = bestTimeToVisit;
    }

    public String getRecommendedStay() {
        return recommendedStay;
    }

    public void setRecommendedStay(String recommendedStay) {
        this.recommendedStay = recommendedStay;
    }

    public List<String> getMustVisit() {
        return mustVisit;
    }

    public void setMustVisit(List<String> mustVisit) {
        this.mustVisit = mustVisit;
    }

    public List<String> getBestFor() {
        return bestFor;
    }

    public void setBestFor(List<String> bestFor) {
        this.bestFor = bestFor;
    }

    public List<String> getGroupTypes() {
        return groupTypes;
    }

    public void setGroupTypes(List<String> groupTypes) {
        this.groupTypes = groupTypes;
    }

    public List<String> getSeasons() {
        return seasons;
    }

    public void setSeasons(List<String> seasons) {
        this.seasons = seasons;
    }

    public List<PhotoSpot> getPhotoSpots() {
        return photoSpots;
    }

    public void setPhotoSpots(List<PhotoSpot> photoSpots) {
        this.photoSpots = photoSpots;
    }

    public List<String> getTopAttractions() {
        return topAttractions;
    }

    public void setTopAttractions(List<String> topAttractions) {
        this.topAttractions = topAttractions;
    }

    public List<String> getBestCafes() {
        return bestCafes;
    }

    public void setBestCafes(List<String> bestCafes) {
        this.bestCafes = bestCafes;
    }

    public List<String> getBestRestaurants() {
        return bestRestaurants;
    }

    public void setBestRestaurants(List<String> bestRestaurants) {
        this.bestRestaurants = bestRestaurants;
    }

    public List<String> getLocalFoods() {
        return localFoods;
    }

    public void setLocalFoods(List<String> localFoods) {
        this.localFoods = localFoods;
    }

    public List<String> getTravelTips() {
        return travelTips;
    }

    public void setTravelTips(List<String> travelTips) {
        this.travelTips = travelTips;
    }
}