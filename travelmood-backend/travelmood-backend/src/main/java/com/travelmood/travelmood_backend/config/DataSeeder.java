package com.travelmood.travelmood_backend.config;

import com.travelmood.travelmood_backend.entity.City;
import com.travelmood.travelmood_backend.entity.PhotoSpot;
import com.travelmood.travelmood_backend.repository.CityRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedCities(CityRepository cityRepository) {
        return args -> {

            if (cityRepository.count() > 0) {
                return;
            }

            City rome = new City();
            rome.setName("Rome");
            rome.setCountry("Italy");
            rome.setDescription(
                "Rome is one of the oldest cities in the world, famous for its ancient history, iconic landmarks, authentic Italian cuisine and vibrant atmosphere."
            );
            rome.setShortTagline("Best for history and authentic Italian food");
            rome.setMustVisit(List.of(
                "Colosseum",
                "Trevi Fountain",
                "Vatican City"
            ));
            rome.setBestFor(List.of(
                "Culture",
                "Food",
                "Photo-worthy"
            ));
            rome.setGroupTypes(List.of(
                "Couple",
                "Family",
                "Solo"
            ));
            rome.setSeasons(List.of(
                "Spring",
                "Autumn"
            ));
            rome.setBudgetStyle("Standard");
            rome.setAverageBudget(180);
            rome.setPhotoSpots(List.of(
                new PhotoSpot(
                    "Trevi Fountain",
                    "https://images.unsplash.com/photo-1525874684015-58379d421a52"
                ),
                new PhotoSpot(
                    "Spanish Steps",
                    "https://romesite.com/images/spanish_steps.webp"
                ),
                new PhotoSpot(
                    "Colosseum viewpoint",
                    "https://images.unsplash.com/photo-1552832230-c0197dd311b5"
                )
            ));
            rome.setTopAttractions(List.of(
                "Colosseum",
                "Trevi Fountain",
                "Roman Forum",
                "Pantheon",
                "Vatican Museums"
            ));
            rome.setBestCafes(List.of(
                "Sant’Eustachio Il Caffè",
                "Tazza d’Oro",
                "Roscioli Caffè"
            ));
            rome.setBestRestaurants(List.of(
                "Trattoria Da Enzo al 29",
                "Roscioli",
                "Felice a Testaccio"
            ));
            rome.setLocalFoods(List.of(
                "Carbonara",
                "Cacio e Pepe",
                "Supplì",
                "Tiramisu"
            ));
            rome.setTravelTips(List.of(
                "Wear comfortable shoes because of cobblestone streets.",
                "Book Colosseum tickets online to skip the long lines.",
                "Visit Trevi Fountain early in the morning to avoid crowds.",
                "Avoid restaurants directly next to tourist attractions."
            ));
            rome.setWeatherInfo(
                "Mild springs, hot summers and pleasant autumns."
            );
            rome.setBestTimeToVisit(
                "April - June, September - October"
            );
            rome.setRecommendedStay("3–4 days");
            rome.setImageUrl(
                "https://images.unsplash.com/photo-1552832230-c0197dd311b5"
            );

            cityRepository.save(rome);

            System.out.println("TravelMood cities seeded successfully.");
        };
    }
}