package com.example.foodmoodbackend.foodmood.dto;

import lombok.Data;

@Data
public class LoginRequestDTO
{
    private String email;
    private String password;
}
