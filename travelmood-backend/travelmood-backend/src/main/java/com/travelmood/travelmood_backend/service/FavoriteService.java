package com.travelmood.travelmood_backend.service;

import com.travelmood.travelmood_backend.entity.Favorite;
import com.travelmood.travelmood_backend.repository.FavoriteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;

    public FavoriteService(FavoriteRepository favoriteRepository) {
        this.favoriteRepository = favoriteRepository;
    }

    public List<Favorite> getAllFavorites() {
        return favoriteRepository.findAll();
    }

    public Favorite addFavorite(Long cityId) {
        return favoriteRepository.findByCityId(cityId)
                .orElseGet(() -> favoriteRepository.save(new Favorite(cityId)));
    }

    @Transactional
    public boolean removeFavorite(Long cityId) {
        if (!favoriteRepository.existsByCityId(cityId)) {
            return false;
        }

        favoriteRepository.deleteByCityId(cityId);
        return true;
    }
}