package com.shopease.inventory.config;

import com.shopease.inventory.entity.InventoryItem;
import com.shopease.inventory.repository.InventoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedInventory(InventoryRepository repository) {
        return args -> {
            if (repository.count() > 0) return;
            repository.saveAll(List.of(
                    new InventoryItem(1L, "Sony WH-1000XM5 Headphones", 30),
                    new InventoryItem(2L, "Apple Watch Series 9", 22),
                    new InventoryItem(3L, "Mechanical Gaming Keyboard", 40),
                    new InventoryItem(4L, "Ultra-Boost Running Shoes", 35),
                    new InventoryItem(5L, "Classic Denim Jacket", 28),
                    new InventoryItem(6L, "Minimalist Cotton Hoodie", 45),
                    new InventoryItem(7L, "Ceramic Pour-Over Coffee Set", 25),
                    new InventoryItem(8L, "LED Architect Desk Lamp", 50),
                    new InventoryItem(9L, "Spring Boot in Action", 60),
                    new InventoryItem(10L, "Clean Code Handbook", 75),
                    new InventoryItem(11L, "Leather Everyday Backpack", 30),
                    new InventoryItem(12L, "Polarized Aviator Sunglasses", 40)
            ));
        };
    }
}
