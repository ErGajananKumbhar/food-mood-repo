package com.example.foodmoodbackend.foodmood.repository;

import com.example.foodmoodbackend.foodmood.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Repository;

import javax.transaction.Transactional;
import java.util.Date;
import java.util.List;

// CartItemRepository.java
@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByCustomerId(Integer customerId);
    @Modifying
    @Transactional
    void deleteByCustomerId(int customerId);
    @Modifying
    @Transactional
    void deleteByCustomerIdAndProductId(int customerId, Long productId);

    List<CartItem> findByInsertedDateBefore(Date date);

}

