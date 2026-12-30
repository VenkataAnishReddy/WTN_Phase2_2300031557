package com.shopease.cart.controller;

import com.shopease.cart.entity.CartItem;
import com.shopease.cart.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@Tag(name = "Shopping Cart", description = "Add, update, remove, and view cart items")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    @Operation(summary = "Get current user's shopping cart")
    public ResponseEntity<Map<String, Object>> getCart(@RequestHeader("X-User-Id") Long userId) {
        List<CartItem> items = cartService.getCart(userId);
        BigDecimal total = items.stream()
                .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        int count = items.stream().mapToInt(CartItem::getQuantity).sum();

        Map<String, Object> response = new HashMap<>();
        response.put("items", items);
        response.put("totalAmount", total);
        response.put("totalItems", count);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/items")
    @Operation(summary = "Add an item to the cart")
    public ResponseEntity<CartItem> addItem(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody CartItem item) {
        return ResponseEntity.ok(cartService.addToCart(userId, item));
    }

    @PutMapping("/items/{itemId}")
    @Operation(summary = "Update item quantity in the cart")
    public ResponseEntity<?> updateQuantity(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long itemId,
            @RequestBody Map<String, Integer> body) {
        int quantity = body.getOrDefault("quantity", 1);
        CartItem updated = cartService.updateQuantity(userId, itemId, quantity);
        if (updated == null) {
            return ResponseEntity.ok(Map.of("message", "Item removed"));
        }
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/items/{itemId}")
    @Operation(summary = "Remove an item from the cart")
    public ResponseEntity<Map<String, String>> removeItem(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long itemId) {
        cartService.removeItem(userId, itemId);
        return ResponseEntity.ok(Map.of("message", "Item removed"));
    }

    @DeleteMapping
    @Operation(summary = "Clear entire cart")
    public ResponseEntity<Map<String, String>> clearCart(@RequestHeader("X-User-Id") Long userId) {
        cartService.clearCart(userId);
        return ResponseEntity.ok(Map.of("message", "Cart cleared"));
    }
}
