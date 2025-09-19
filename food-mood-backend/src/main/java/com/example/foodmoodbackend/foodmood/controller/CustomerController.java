package com.example.foodmoodbackend.foodmood.controller;

import com.example.foodmoodbackend.foodmood.dto.CustomerRequestDTO;
import com.example.foodmoodbackend.foodmood.dto.CustomerResponseDTO;
import com.example.foodmoodbackend.foodmood.dto.LoginRequestDTO;
import com.example.foodmoodbackend.foodmood.model.Customer;
import com.example.foodmoodbackend.foodmood.repository.CustomerRepository;
import com.example.foodmoodbackend.foodmood.security.JwtAuthResponse;
import com.example.foodmoodbackend.foodmood.security.JwtTokenHelper;
import com.example.foodmoodbackend.foodmood.service.CustomerService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Slf4j
@RestController
@RequestMapping("/api")
public class CustomerController {

    @Autowired
    CustomerService customerService;

    @Autowired
    CustomerRepository customerRepository;

    @Autowired
    UserDetailsService userDetailsService;

    @Autowired
    JwtTokenHelper jwtTokenHelper;

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    PasswordEncoder passwordEncoder;

    @GetMapping
    public List<CustomerResponseDTO> getCustomer() {
        return customerService.getAllCustomer();
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> createCustomer(@RequestBody CustomerRequestDTO customerDTO) {
        log.info("Registering customer: {}", customerDTO.getEmail());

        Map<String, String> response = new HashMap<>();

        if (customerRepository.findByEmail(customerDTO.getEmail()).isPresent()) {
            response.put("message", "Customer already registered with this email");
            return new ResponseEntity<>(response, HttpStatus.CONFLICT);
        }

        customerService.createCustomer(customerDTO);
        response.put("message", "User Registered Successfully");
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> customerLogin(@Validated @RequestBody LoginRequestDTO loginRequestDTO) {
        Optional<Customer> customerExist = customerRepository.findByEmail(loginRequestDTO.getEmail());
        Map<String, String> errorResponse = new HashMap<>();

        // ✅ Use BCrypt to validate password
        if (customerExist.isEmpty() ||
                !passwordEncoder.matches(loginRequestDTO.getPassword(), customerExist.get().getPassword())) {
            errorResponse.put("error", "Invalid email or password");
            return new ResponseEntity<>(errorResponse, HttpStatus.UNAUTHORIZED);
        }


        log.info("Login attempt: {}", loginRequestDTO.getEmail());

        UserDetails userDetails = this.userDetailsService.loadUserByUsername(loginRequestDTO.getEmail());

        CustomerResponseDTO customerResponseDTO = new CustomerResponseDTO();
        customerResponseDTO.setCustomerId(customerExist.get().getId());
        customerResponseDTO.setFName(customerExist.get().getFirstName());
        customerResponseDTO.setLName(customerExist.get().getLastName());
        customerResponseDTO.setEmail(customerExist.get().getEmail());

        // ✅ Generate JWT token
        String token = this.jwtTokenHelper.generateToken(userDetails.getUsername());
         String role;
        if(customerExist.get().getEmail().equals("admin@gmail.com"))
            role="admin";
        else
            role="user";
        JwtAuthResponse jwtAuthResponse = new JwtAuthResponse();
        jwtAuthResponse.setUser(customerResponseDTO);
        jwtAuthResponse.setToken(token);
        jwtAuthResponse.setRole(role);
        return ResponseEntity.ok(jwtAuthResponse);
    }
}
