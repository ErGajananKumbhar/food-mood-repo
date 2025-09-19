package com.example.foodmoodbackend.foodmood.exception;


public class ProductNotFoundException extends RuntimeException{
    public ProductNotFoundException(String pnef)
    {
        super(pnef);
    }
}
