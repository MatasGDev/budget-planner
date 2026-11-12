package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerUser(String username, String email, String rawPassword) {
        if(userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email is already in use!");
        }

        String hashedPassword = passwordEncoder.encode(rawPassword);

        User newUser = new User(username, email, hashedPassword);

        return userRepository.save(newUser);
    }
    public void authenticateUser(String emailOrUsername, String rawPassword) {
        User user = userRepository.findByEmail(emailOrUsername).orElse(null);

        if (user == null) {
            user = userRepository.findByUsername(emailOrUsername).orElse(null);
        }

        if (user == null) {
            throw new RuntimeException("This Email/Username does not exist!");
        }

        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            throw new RuntimeException("Invalid password!");
        }
    }
}
