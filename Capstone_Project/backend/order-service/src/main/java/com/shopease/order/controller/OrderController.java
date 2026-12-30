package com.shopease.order.controller;

import com.shopease.order.dto.PlaceOrderRequest;
import com.shopease.order.entity.Order;
import com.shopease.order.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@Tag(name = "Orders", description = "Order placement and order history APIs")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    @Operation(summary = "Place a new order")
    public ResponseEntity<Order> placeOrder(
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader(value = "X-User-Email", defaultValue = "") String email,
            @Valid @RequestBody PlaceOrderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.placeOrder(userId, email, request));
    }

    @GetMapping("/my")
    @Operation(summary = "Get logged-in customer's orders")
    public ResponseEntity<List<Order>> getMyOrders(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(orderService.getOrdersByUser(userId));
    }

    @GetMapping
    @Operation(summary = "Get all orders (Admin)")
    public ResponseEntity<List<Order>> getAllOrders(
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role) {
        if (!"ROLE_ADMIN".equals(role)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get order details by ID")
    public ResponseEntity<Order> getOrder(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    @PutMapping("/{id}/status")
    @Operation(summary = "Update order status")
    public ResponseEntity<Map<String, String>> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        orderService.updateOrderStatus(id, body.get("status"));
        return ResponseEntity.ok(Map.of("message", "Order status updated"));
    }

    @PutMapping("/{id}/paid")
    @Operation(summary = "Mark order as paid (Payment sync fallback)")
    public ResponseEntity<Map<String, String>> markPaid(@PathVariable Long id) {
        orderService.markOrderPaid(id);
        return ResponseEntity.ok(Map.of("message", "Order marked as paid"));
    }
}
