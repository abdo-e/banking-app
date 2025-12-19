package com.bank.rahma.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Date;

@Entity
@Table(name = "clients")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long account_num;

    private Integer account_password;
    private String first_name;
    private String last_name;
    private Long numtel;
    private Double account_balance;
    private Integer cvv;
    
    @Temporal(TemporalType.TIMESTAMP)
    private Date date_ajout;
    
    @Temporal(TemporalType.TIMESTAMP)
    private Date last_transaction;
    
    @Temporal(TemporalType.DATE)
    private Date expire;
    
    @Temporal(TemporalType.DATE)
    private Date date_valid;
    
    private String mail;
}
