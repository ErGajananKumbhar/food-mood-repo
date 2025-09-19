package com.example.foodmoodbackend.foodmood.service;

import com.example.foodmoodbackend.foodmood.dto.ProductRequestDTO;
import com.example.foodmoodbackend.foodmood.model.Product;
import com.example.foodmoodbackend.foodmood.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepo;

    public ProductService(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    public String addProduct(ProductRequestDTO dto) {
        if (productRepo.existsByNameAndDescription(dto.getName(), dto.getDescription())) {
            return "Product already exists";
        }

        Product product = new Product();
        product.setName(dto.getName());
        product.setPrice(dto.getPrice());
        product.setImageUrl(dto.getImageUrl());
        product.setStock(dto.getStock());
        product.setDescription(dto.getDescription());

        productRepo.save(product);
        return "Product added successfully";
    }
    public Product getProductById(Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id " + id));
    }
    public boolean deleteProductByName(String productName) {
        if(!productRepo.existsByName(productName)) {
            return false;
        }
        productRepo.deleteByName(productName);
        return true;
    }

}

