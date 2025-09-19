package com.example.foodmoodbackend.foodmood.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.foodmoodbackend.foodmood.model.Customer;
import com.example.foodmoodbackend.foodmood.model.Role;
import com.example.foodmoodbackend.foodmood.repository.CustomerRepository;
import com.example.foodmoodbackend.foodmood.repository.RoleRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(CustomerRepository customerRepo, RoleRepository roleRepo, PasswordEncoder encoder) {
        return args -> {
            // Ensure roles exist
            Role adminRole = roleRepo.findByRoleName("ADMIN")
                    .orElseGet(() -> roleRepo.save(new Role("ADMIN")));

            Role userRole = roleRepo.findByRoleName("USER")
                    .orElseGet(() -> roleRepo.save(new Role("USER")));

            // Re-fetch to ensure they are managed entities
            adminRole = roleRepo.findById(adminRole.getId()).get();
            userRole = roleRepo.findById(userRole.getId()).get();

            // Create default admin user if not present
            if (customerRepo.findByEmail("admin@gmail.com").isEmpty()) {
                Customer admin = new Customer();
                admin.setFirstName("Admin");
                admin.setLastName("User");
                admin.setEmail("admin@gmail.com");
                admin.setPassword(encoder.encode("admin@123"));

                // Assign both roles
                admin.getRoles().add(adminRole);
                admin.getRoles().add(userRole);

                customerRepo.save(admin);
                System.out.println("✅ Default admin created with email=admin@gmail.com, password=admin@123");
            } else {
                System.out.println("ℹ️ Admin already exists in DB");
            }
        };
    }
}
