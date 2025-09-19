package com.example.foodmoodbackend.foodmood.dto;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.time.LocalDate;
@Data
public class CustomerResponseDTO
{
    @JsonProperty("id")
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private int customerId;
    private String fName;
    private String lName;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")

    private LocalDate dob;
    private String email;

}

