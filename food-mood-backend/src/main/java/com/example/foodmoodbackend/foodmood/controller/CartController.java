package com.example.foodmoodbackend.foodmood.controller;

import com.example.foodmoodbackend.foodmood.exception.ProductNotFoundException;
import com.example.foodmoodbackend.foodmood.model.CartItem;
import com.example.foodmoodbackend.foodmood.model.Customer;
import com.example.foodmoodbackend.foodmood.model.Product;
import com.example.foodmoodbackend.foodmood.repository.CartItemRepository;
import com.example.foodmoodbackend.foodmood.repository.CustomerRepository;
import com.example.foodmoodbackend.foodmood.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Optional;

// CartController.java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {
    private final CartItemRepository cartRepo;
    private final ProductRepository productRepo;
    private final CustomerRepository customerRepo;

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(
            @RequestParam Long productId,
            @RequestParam int qty,
            Principal principal) {
        Optional<Customer> customer = customerRepo.findByEmail(principal.getName());
        Product product = productRepo.findById(productId).orElseThrow();

        CartItem item = cartRepo.findByCustomerId(customer.get().getId())
                .stream()
                .filter(ci -> ci.getProduct().getId().equals(productId))
                .findFirst()
                .orElse(new CartItem(null, product, 0,null,customer));

        item.setQty(item.getQty() + qty);
        cartRepo.save(item);
        return ResponseEntity.ok("Added to cart");
    }

    @GetMapping
    public List<CartItem> getCart(Principal principal) {
        Optional<Customer> customer = customerRepo.findByEmail(principal.getName());
        return cartRepo.findByCustomerId(customer.get().getId());
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long productId, Principal principal) {
        Optional<Customer> customer = customerRepo.findByEmail(principal.getName());

        // check if product actually exists in cart
        CartItem item = cartRepo.findByCustomerId(customer.get().getId())
                .stream()
                .filter(ci -> ci.getProduct().getId().equals(productId))
                .findFirst()
                .orElseThrow(() -> new ProductNotFoundException("Product not found in cart"));

        cartRepo.deleteByCustomerIdAndProductId(customer.get().getId(), productId);
        return ResponseEntity.ok("Removed");
    }


    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart(Principal principal) {
        Optional<Customer> customer = customerRepo.findByEmail(principal.getName());
        cartRepo.deleteByCustomerId(customer.get().getId());
        return ResponseEntity.ok("Cleared");
    }
}
