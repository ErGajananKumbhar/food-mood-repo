package com.example.foodmoodbackend.foodmood.controller;


import com.example.foodmoodbackend.foodmood.dto.ProductRequestDTO;
import com.example.foodmoodbackend.foodmood.model.Product;
import com.example.foodmoodbackend.foodmood.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping("/add")
    public ResponseEntity<String> addProduct(@RequestBody ProductRequestDTO dto) {
        String message = productService.addProduct(dto);
        if(message.equals("Product already exists")) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(message);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(message);
    }








    // ✅ Get all products
    @GetMapping
    public List<Product> getAllProducts() {

        return productService.getAllProducts();
    }

    // ✅ Get product by ID
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    
}

