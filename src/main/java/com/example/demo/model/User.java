package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "app_user")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String username;
    private String email;
    private String password;

    protected User() {
    }
    public User(String username, String email, String password) {

        this.username = username;
        this.email = email;
        this.password = password;
    }
    public String getPassword() {
        return password;
    }
}
