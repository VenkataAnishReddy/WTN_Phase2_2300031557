package com.shopease.product.controller;

import com.shopease.product.entity.Category;
import com.shopease.product.entity.Product;
import com.shopease.product.entity.Review;
import com.shopease.product.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@Tag(name = "Products & Categories", description = "Product catalog, search, filtering, categories, and reviews")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    @Operation(summary = "Search and filter products")
    public ResponseEntity<List<Product>> getProducts(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) String sort) {
        return ResponseEntity.ok(productService.getProducts(keyword, categoryId, minPrice, maxPrice, sort));
    }

    @GetMapping("/products/featured")
    @Operation(summary = "Get featured products")
    public ResponseEntity<List<Product>> getFeaturedProducts() {
        return ResponseEntity.ok(productService.getFeaturedProducts());
    }

    @GetMapping("/products/{id}")
    @Operation(summary = "Get product details by ID")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    @PostMapping("/products")
    @Operation(summary = "Create a new product (Admin)")
    public ResponseEntity<Product> createProduct(
            @Valid @RequestBody Product product,
            @RequestParam(required = false) Long categoryId) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(productService.createProduct(product, categoryId));
    }

    @PutMapping("/products/{id}")
    @Operation(summary = "Update a product (Admin)")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody Product product,
            @RequestParam(required = false) Long categoryId) {
        return ResponseEntity.ok(productService.updateProduct(id, product, categoryId));
    }

    @DeleteMapping("/products/{id}")
    @Operation(summary = "Delete a product (Admin)")
    public ResponseEntity<Map<String, String>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(Map.of("message", "Product deleted"));
    }

    @GetMapping("/categories")
    @Operation(summary = "List all categories")
    public ResponseEntity<List<Category>> getCategories() {
        return ResponseEntity.ok(productService.getAllCategories());
    }

    @PostMapping("/categories")
    @Operation(summary = "Create a category (Admin)")
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.createCategory(category));
    }

    @DeleteMapping("/categories/{id}")
    @Operation(summary = "Delete a category (Admin)")
    public ResponseEntity<Map<String, String>> deleteCategory(@PathVariable Long id) {
        productService.deleteCategory(id);
        return ResponseEntity.ok(Map.of("message", "Category deleted"));
    }

    @GetMapping("/products/{id}/reviews")
    @Operation(summary = "Get reviews for a product")
    public ResponseEntity<List<Review>> getReviews(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getReviews(id));
    }

    @PostMapping("/products/{id}/reviews")
    @Operation(summary = "Submit a review for a product")
    public ResponseEntity<Review> addReview(
            @PathVariable Long id,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader(value = "X-User-Email", defaultValue = "Customer") String userEmail,
            @RequestBody Map<String, Object> body) {
        int rating = Integer.parseInt(String.valueOf(body.getOrDefault("rating", 5)));
        String comment = String.valueOf(body.getOrDefault("comment", ""));
        String userName = String.valueOf(body.getOrDefault("userName", userEmail.split("@")[0]));
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(productService.addReview(id, userId, userName, rating, comment));
    }
}
