package com.example.foodmoodbackend.foodmood.security;


import com.example.foodmoodbackend.foodmood.dto.CustomerResponseDTO;
import lombok.Data;

@Data
public class JwtAuthResponse {
    private CustomerResponseDTO user;

    private String token;

    private String role;

}
