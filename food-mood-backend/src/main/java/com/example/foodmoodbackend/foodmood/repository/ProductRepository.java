package com.example.foodmoodbackend.foodmood.repository;

import com.example.foodmoodbackend.foodmood.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
        boolean existsByNameAndDescription(String name, String description);
        boolean existsByName(String name);
        void deleteByName(String name);
    }


