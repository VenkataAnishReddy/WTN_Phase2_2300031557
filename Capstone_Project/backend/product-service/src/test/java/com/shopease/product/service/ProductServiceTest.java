package com.shopease.product.service;

import com.shopease.product.entity.Product;
import com.shopease.product.entity.Review;
import com.shopease.product.repository.CategoryRepository;
import com.shopease.product.repository.ProductRepository;
import com.shopease.product.repository.ReviewRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;
    @Mock
    private CategoryRepository categoryRepository;
    @Mock
    private ReviewRepository reviewRepository;

    @InjectMocks
    private ProductService productService;

    @Test
    void addReviewShouldUpdateAverageRating() {
        Product product = new Product();
        product.setId(1L);
        product.setName("Headphones");
        product.setPrice(BigDecimal.valueOf(24999));

        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(reviewRepository.save(any(Review.class))).thenAnswer(inv -> inv.getArgument(0));
        when(reviewRepository.findByProductIdOrderByCreatedAtDesc(1L)).thenReturn(List.of(
                new Review(1L, 2L, "A", 5, "Great"),
                new Review(1L, 3L, "B", 4, "Good")
        ));

        Review saved = productService.addReview(1L, 2L, "A", 5, "Great");
        assertEquals(5, saved.getRating());
        assertEquals(4.5, product.getRating());
        assertEquals(2, product.getReviewCount());
    }
}
