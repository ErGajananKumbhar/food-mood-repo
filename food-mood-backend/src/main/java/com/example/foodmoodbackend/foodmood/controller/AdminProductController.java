package com.example.foodmoodbackend.foodmood.controller;

import com.example.foodmoodbackend.foodmood.dto.ProductRequestDTO;
import com.example.foodmoodbackend.foodmood.model.Product;
import com.example.foodmoodbackend.foodmood.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
public class AdminProductController {

    private final ProductService productService;

    public AdminProductController(ProductService productService) {
        this.productService = productService;
    }

    // ✅ Add Product
    @PostMapping("/add")
    public ResponseEntity<String> addProduct(@RequestBody ProductRequestDTO dto) {
        String message = productService.addProduct(dto);
        if(message.equals("Product already exists")) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(message);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(message);
    }
    @GetMapping
    public List<Product> getAllProducts() {

        return productService.getAllProducts();
    }

    // ✅ Get product by ID
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }
    // ✅ Delete Product by name
    @DeleteMapping("/delete/{productName}")
    public ResponseEntity<String> deleteProduct(@PathVariable String productName) {
        boolean deleted = productService.deleteProductByName(productName);
        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Product not found");
        }
        return ResponseEntity.ok("Product deleted successfully");
    }
}

