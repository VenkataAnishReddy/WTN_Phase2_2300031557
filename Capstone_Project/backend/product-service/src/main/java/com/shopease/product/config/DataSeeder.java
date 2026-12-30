package com.shopease.product.config;

import com.shopease.product.entity.Category;
import com.shopease.product.entity.Product;
import com.shopease.product.entity.Review;
import com.shopease.product.repository.CategoryRepository;
import com.shopease.product.repository.ProductRepository;
import com.shopease.product.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedCatalog(CategoryRepository categoryRepository,
                                  ProductRepository productRepository,
                                  ReviewRepository reviewRepository) {
        return args -> {
            if (categoryRepository.count() > 0) {
                return;
            }

            Category electronics = categoryRepository.save(new Category("Electronics", "Smartphones, audio, laptops & gadgets"));
            Category fashion = categoryRepository.save(new Category("Fashion", "Trendy apparel, footwear & essentials"));
            Category home = categoryRepository.save(new Category("Home & Living", "Modern decor, kitchen & workspace gear"));
            Category books = categoryRepository.save(new Category("Books", "Bestselling tech, fiction & productivity reads"));
            Category accessories = categoryRepository.save(new Category("Accessories", "Watches, bags, sunglasses & everyday carry"));

            List<Product> products = productRepository.saveAll(List.of(
                    new Product("Sony WH-1000XM5 Headphones",
                            "Industry-leading noise cancelling wireless headphones with 30-hour battery life and crystal clear hands-free calling.",
                            BigDecimal.valueOf(24999), BigDecimal.valueOf(29990),
                            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
                            "Sony", electronics, 4.8, 124, 30, true),
                    new Product("Apple Watch Series 9",
                            "Advanced health sensors, bright Always-On Retina display, crash detection, and seamless fitness tracking.",
                            BigDecimal.valueOf(36999), BigDecimal.valueOf(41900),
                            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
                            "Apple", electronics, 4.7, 98, 22, true),
                    new Product("Mechanical Gaming Keyboard",
                            "Compact 75% wireless mechanical keyboard with tactile switches, aluminum frame, and customizable RGB backlight.",
                            BigDecimal.valueOf(5499), BigDecimal.valueOf(7999),
                            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
                            "Keychron", electronics, 4.6, 65, 40, false),
                    new Product("Ultra-Boost Running Shoes",
                            "Lightweight breathable knit running shoes with responsive cushioning designed for daily runs and comfort.",
                            BigDecimal.valueOf(6999), BigDecimal.valueOf(9999),
                            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
                            "Nike", fashion, 4.7, 142, 35, true),
                    new Product("Classic Denim Jacket",
                            "Timeless tailored cotton denim jacket with brushed metal buttons and soft interior lining.",
                            BigDecimal.valueOf(2899), BigDecimal.valueOf(3999),
                            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
                            "Levi's", fashion, 4.4, 54, 28, false),
                    new Product("Minimalist Cotton Hoodie",
                            "Heavyweight 400 GSM combed cotton pullover hoodie with relaxed fit and kangaroo pocket.",
                            BigDecimal.valueOf(1899), BigDecimal.valueOf(2799),
                            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
                            "Uniqlo", fashion, 4.5, 81, 45, false),
                    new Product("Ceramic Pour-Over Coffee Set",
                            "Handcrafted matte ceramic coffee dripper and carafe for smooth café-style morning brews.",
                            BigDecimal.valueOf(2199), BigDecimal.valueOf(2999),
                            "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80",
                            "Fellow", home, 4.8, 39, 25, true),
                    new Product("LED Architect Desk Lamp",
                            "Adjustable warm-to-cool LED desk lamp with touch dimmer and built-in USB charging port.",
                            BigDecimal.valueOf(1699), BigDecimal.valueOf(2499),
                            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
                            "Philips", home, 4.5, 47, 50, false),
                    new Product("Spring Boot in Action",
                            "Comprehensive practical guide to building cloud-native Java microservices and REST APIs with Spring Boot.",
                            BigDecimal.valueOf(899), BigDecimal.valueOf(1299),
                            "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
                            "Manning", books, 4.9, 112, 60, false),
                    new Product("Clean Code Handbook",
                            "Essential principles, patterns, and practices of agile software craftsmanship for modern developers.",
                            BigDecimal.valueOf(749), BigDecimal.valueOf(1099),
                            "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80",
                            "Pearson", books, 4.8, 203, 75, true),
                    new Product("Leather Everyday Backpack",
                            "Water-resistant vegan leather backpack with padded 16-inch laptop compartment and hidden anti-theft pocket.",
                            BigDecimal.valueOf(3499), BigDecimal.valueOf(4999),
                            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
                            "Fossil", accessories, 4.6, 73, 30, true),
                    new Product("Polarized Aviator Sunglasses",
                            "UV400 polarized lenses housed in a feather-light titanium frame for crisp outdoor vision.",
                            BigDecimal.valueOf(2499), BigDecimal.valueOf(3499),
                            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
                            "Ray-Ban", accessories, 4.5, 61, 40, false)
            ));

            // Seed a couple of sample reviews
            Product first = products.get(0);
            reviewRepository.save(new Review(first.getId(), 2L, "Aarav Sharma", 5,
                    "Incredible sound clarity and noise cancellation. Worth every rupee!"));
            reviewRepository.save(new Review(first.getId(), 3L, "Priya Patel", 4,
                    "Super comfortable for long study and work sessions. Battery lasts all week."));
        };
    }
}
