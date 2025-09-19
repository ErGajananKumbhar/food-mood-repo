package com.example.foodmoodbackend.foodmood.schedular;


import com.example.foodmoodbackend.foodmood.model.CartItem;
import com.example.foodmoodbackend.foodmood.repository.CartItemRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.Calendar;
import java.util.Date;
import java.util.List;

@Component
public class CartCleanupScheduler {

    private final CartItemRepository cartItemRepository;

    public CartCleanupScheduler(CartItemRepository cartItemRepository) {
        this.cartItemRepository = cartItemRepository;
    }

    // Run every day at midnight
    @Scheduled(cron = "0 0 0 * * ?")
    public void cleanupOldCartItems() {
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DAY_OF_MONTH, -7); // items older than 7 days
        Date cutoffDate = cal.getTime();

        List<CartItem> oldItems = cartItemRepository.findByInsertedDateBefore(cutoffDate);

        if (!oldItems.isEmpty()) {
            cartItemRepository.deleteAll(oldItems);
            System.out.println("🧹 Deleted " + oldItems.size() + " old cart items.");
        }
    }
}
