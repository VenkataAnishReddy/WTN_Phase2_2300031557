package com.shopease.inventory.controller;

import com.shopease.inventory.entity.InventoryItem;
import com.shopease.inventory.service.InventoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inventory")
@Tag(name = "Inventory", description = "Stock tracking and management APIs")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @GetMapping
    @Operation(summary = "Get all inventory stock records")
    public ResponseEntity<List<InventoryItem>> getAll() {
        return ResponseEntity.ok(inventoryService.getAllInventory());
    }

    @GetMapping("/{productId}")
    @Operation(summary = "Get stock for a product")
    public ResponseEntity<InventoryItem> getByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(inventoryService.getByProductId(productId));
    }

    @PostMapping
    @Operation(summary = "Create or update inventory item (Admin)")
    public ResponseEntity<InventoryItem> upsert(@RequestBody InventoryItem item) {
        return ResponseEntity.ok(inventoryService.createOrUpdate(item));
    }

    @PutMapping("/{productId}")
    @Operation(summary = "Set stock quantity for a product (Admin)")
    public ResponseEntity<InventoryItem> updateStock(
            @PathVariable Long productId,
            @RequestBody Map<String, Integer> body) {
        int stockQuantity = body.getOrDefault("stockQuantity", 0);
        return ResponseEntity.ok(inventoryService.updateStock(productId, stockQuantity));
    }

    @PutMapping("/{productId}/deduct")
    @Operation(summary = "Deduct stock quantity for a product (Order sync fallback)")
    public ResponseEntity<InventoryItem> deductStock(
            @PathVariable Long productId,
            @RequestBody Map<String, Integer> body) {
        int quantity = body.getOrDefault("quantity", 1);
        return ResponseEntity.ok(inventoryService.deductStock(productId, quantity));
    }
}
