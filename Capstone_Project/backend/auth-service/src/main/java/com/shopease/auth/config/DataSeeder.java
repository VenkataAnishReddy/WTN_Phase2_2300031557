package com.shopease.auth.config;

import com.shopease.auth.entity.User;
import com.shopease.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmail("admin@shopease.com")) {
                userRepository.save(new User(
                        "Store Admin",
                        "admin@shopease.com",
                        passwordEncoder.encode("admin123"),
                        "ROLE_ADMIN",
                        "9876543210",
                        "ShopEase HQ, Hyderabad"
                ));
            }
            if (!userRepository.existsByEmail("customer@shopease.com")) {
                userRepository.save(new User(
                        "Aarav Sharma",
                        "customer@shopease.com",
                        passwordEncoder.encode("customer123"),
                        "ROLE_CUSTOMER",
                        "9123456780",
                        "42 MG Road, Vijayawada"
                ));
            }
        };
    }
}
