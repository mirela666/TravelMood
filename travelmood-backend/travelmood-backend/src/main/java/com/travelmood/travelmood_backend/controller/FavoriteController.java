package com.travelmood.travelmood_backend.controller;

import com.travelmood.travelmood_backend.entity.Favorite;
import com.travelmood.travelmood_backend.service.FavoriteService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "http://localhost:4200")
public class FavoriteController {

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @GetMapping
    public List<Favorite> getAllFavorites() {
        return favoriteService.getAllFavorites();
    }

    @PostMapping("/{cityId}")
    public Favorite addFavorite(@PathVariable Long cityId) {
        return favoriteService.addFavorite(cityId);
    }

    @DeleteMapping("/{cityId}")
    public ResponseEntity<Void> removeFavorite(@PathVariable Long cityId) {
        boolean removed = favoriteService.removeFavorite(cityId);

        if (!removed) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}