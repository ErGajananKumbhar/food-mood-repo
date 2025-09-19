package com.example.foodmoodbackend.foodmood.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.util.Date;
import java.util.Optional;

// CartItem.java
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Product product;

    private int qty;

    @Temporal(TemporalType.TIMESTAMP) // good practice
    private Date insertedDate;

    @ManyToOne
    private Customer customer;

    public CartItem(Long id, Product product, int qty, Date insertedDate, Optional<Customer> customer) {
    }

    @PrePersist
    protected void onCreate() {
        if (insertedDate == null) {
            insertedDate = new Date();
        }
    }

}

