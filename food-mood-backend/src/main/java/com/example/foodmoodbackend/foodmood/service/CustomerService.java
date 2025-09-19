package com.example.foodmoodbackend.foodmood.service;


import com.example.foodmoodbackend.foodmood.dto.CustomerRequestDTO;
import com.example.foodmoodbackend.foodmood.dto.CustomerResponseDTO;
import com.example.foodmoodbackend.foodmood.model.Customer;
import com.example.foodmoodbackend.foodmood.model.Role;
import com.example.foodmoodbackend.foodmood.repository.CustomerRepository;
import com.example.foodmoodbackend.foodmood.repository.RoleRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpSession;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    RoleRepository roleRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    /**
     * Creates a new customer and stores ID in session.
     */
    public void createCustomer(CustomerRequestDTO customerDTO) {
        Customer customer = new Customer();
        customer.setFirstName(customerDTO.getFirstName());
        customer.setLastName(customerDTO.getLastName());
        customer.setEmail(customerDTO.getEmail());

        customer.setPassword(passwordEncoder.encode(customerDTO.getPassword()));

        // ✅ Assign default role USER
        Role userRole = roleRepository.findByRoleName("USER")
                .orElseThrow(() -> new RuntimeException("Default role USER not found"));
        customer.getRoles().add(userRole);
        customerRepository.save(customer);

        // Save customerId in session
        httpSession.setAttribute("customerId", customer.getId());
    }

    /**
     * Retrieves all customers as DTOs.
     */
    public List<CustomerResponseDTO> getAllCustomer() {
        List<Customer> customers = customerRepository.findAll();
        return customers.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Maps Customer entity to response DTO.
     */
    public CustomerResponseDTO mapToDTO(Customer customer) {
        CustomerResponseDTO dto = new CustomerResponseDTO();
        dto.setCustomerId(customer.getId());
        dto.setFName(customer.getFirstName());
        dto.setLName(customer.getLastName());
        dto.setEmail(customer.getEmail());

        return dto;
    }

    /**
     * Just an alias for mapToDTO.
     */
    public CustomerResponseDTO findByEmail(Customer customer) {
        return mapToDTO(customer);
    }
}
