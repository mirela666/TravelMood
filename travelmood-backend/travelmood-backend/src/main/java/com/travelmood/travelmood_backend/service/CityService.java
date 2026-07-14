package com.travelmood.travelmood_backend.service;

import com.travelmood.travelmood_backend.entity.City;
import com.travelmood.travelmood_backend.repository.CityRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CityService {

    private final CityRepository cityRepository;

    public CityService(CityRepository cityRepository) {
        this.cityRepository = cityRepository;
    }

    public List<City> getAllCities() {
        return cityRepository.findAll();
    }

    public Optional<City> getCityById(Long id) {
        return cityRepository.findById(id);
    }

    public City saveCity(City city) {
        return cityRepository.save(city);
    }

    public Optional<City> updateCity(Long id, City updatedCity) {
    return cityRepository.findById(id).map(city -> {

        city.setName(updatedCity.getName());
        city.setCountry(updatedCity.getCountry());
        city.setDescription(updatedCity.getDescription());
        city.setShortTagline(updatedCity.getShortTagline());

        city.setMustVisit(updatedCity.getMustVisit());
        city.setBestFor(updatedCity.getBestFor());
        city.setGroupTypes(updatedCity.getGroupTypes());
        city.setSeasons(updatedCity.getSeasons());

        city.setBudgetStyle(updatedCity.getBudgetStyle());
        city.setAverageBudget(updatedCity.getAverageBudget());

        city.setPhotoSpots(updatedCity.getPhotoSpots());
        city.setTopAttractions(updatedCity.getTopAttractions());
        city.setBestCafes(updatedCity.getBestCafes());
        city.setBestRestaurants(updatedCity.getBestRestaurants());
        city.setLocalFoods(updatedCity.getLocalFoods());
        city.setTravelTips(updatedCity.getTravelTips());

        city.setWeatherInfo(updatedCity.getWeatherInfo());
        city.setBestTimeToVisit(updatedCity.getBestTimeToVisit());
        city.setRecommendedStay(updatedCity.getRecommendedStay());
        city.setImageUrl(updatedCity.getImageUrl());

        return cityRepository.save(city);
    });
}

    public boolean deleteCity(Long id) {
        if (!cityRepository.existsById(id)) {
            return false;
        }

        cityRepository.deleteById(id);
        return true;
    }
}