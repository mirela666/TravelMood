package com.travelmood.travelmood_backend.repository;

import com.travelmood.travelmood_backend.entity.City;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CityRepository extends JpaRepository<City, Long> {

}