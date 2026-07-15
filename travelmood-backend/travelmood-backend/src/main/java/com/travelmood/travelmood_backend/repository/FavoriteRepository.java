package com.travelmood.travelmood_backend.repository;

import com.travelmood.travelmood_backend.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    Optional<Favorite> findByCityId(Long cityId);

    boolean existsByCityId(Long cityId);

    void deleteByCityId(Long cityId);
}