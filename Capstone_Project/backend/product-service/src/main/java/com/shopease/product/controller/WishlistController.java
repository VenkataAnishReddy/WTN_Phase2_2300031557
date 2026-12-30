package com.shopease.product.controller;

import com.shopease.product.entity.Product;
import com.shopease.product.entity.WishlistItem;
import com.shopease.product.repository.ProductRepository;
import com.shopease.product.repository.WishlistRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
@Tag(name = "Wishlist", description = "Customer wishlist management APIs")
public class WishlistController {

    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;

    public WishlistController(WishlistRepository wishlistRepository, ProductRepository productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
    }

    @GetMapping
    @Operation(summary = "Get logged-in user's wishlist")
    public ResponseEntity<List<WishlistItem>> getWishlist(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(wishlistRepository.findByUserId(userId));
    }

    @PostMapping("/{productId}")
    @Operation(summary = "Add product to wishlist")
    public ResponseEntity<WishlistItem> addToWishlist(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long productId) {
        return wishlistRepository.findByUserIdAndProductId(userId, productId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> {
                    Product product = productRepository.findById(productId)
                            .orElseThrow(() -> new IllegalArgumentException("Product not found"));
                    return ResponseEntity.ok(wishlistRepository.save(new WishlistItem(userId, product)));
                });
    }

    @DeleteMapping("/{productId}")
    @Operation(summary = "Remove product from wishlist")
    public ResponseEntity<Map<String, String>> removeFromWishlist(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long productId) {
        wishlistRepository.findByUserIdAndProductId(userId, productId)
                .ifPresent(wishlistRepository::delete);
        return ResponseEntity.ok(Map.of("message", "Removed from wishlist"));
    }
}
