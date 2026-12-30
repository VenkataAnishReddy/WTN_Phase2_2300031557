package com.shopease.delivery.controller;

import com.shopease.delivery.entity.Delivery;
import com.shopease.delivery.service.DeliveryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/delivery")
@Tag(name = "Delivery Tracking", description = "Order shipment and multi-stage delivery tracking APIs")
public class DeliveryController {

    private final DeliveryService deliveryService;

    public DeliveryController(DeliveryService deliveryService) {
        this.deliveryService = deliveryService;
    }

    @GetMapping
    @Operation(summary = "Get all deliveries (Admin)")
    public ResponseEntity<List<Delivery>> getAll() {
        return ResponseEntity.ok(deliveryService.getAllDeliveries());
    }

    @GetMapping("/order/{orderId}")
    @Operation(summary = "Track delivery status for an order")
    public ResponseEntity<Delivery> trackOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(deliveryService.getByOrderId(orderId));
    }

    @PostMapping
    @Operation(summary = "Initialize delivery tracking for an order")
    public ResponseEntity<Delivery> createDelivery(@RequestBody Map<String, Object> body) {
        Long orderId = Long.valueOf(String.valueOf(body.get("orderId")));
        String orderNumber = body.get("orderNumber") != null ? String.valueOf(body.get("orderNumber")) : null;
        String address = body.get("shippingAddress") != null ? String.valueOf(body.get("shippingAddress")) : "";
        return ResponseEntity.ok(deliveryService.createDelivery(orderId, orderNumber, address));
    }

    @PutMapping("/order/{orderId}/stage")
    @Operation(summary = "Advance delivery stage (Admin)")
    public ResponseEntity<Delivery> updateStage(
            @PathVariable Long orderId,
            @RequestBody Map<String, String> body) {
        String stage = body.get("stage");
        String location = body.get("location");
        String message = body.get("message");
        return ResponseEntity.ok(deliveryService.updateStage(orderId, stage, location, message));
    }
}
