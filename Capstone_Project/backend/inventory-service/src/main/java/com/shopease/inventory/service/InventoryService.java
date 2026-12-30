package com.shopease.inventory.service;

import com.shopease.inventory.entity.InventoryItem;
import com.shopease.inventory.repository.InventoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryService {

    private final InventoryRepository inventoryRepository;

    public InventoryService(InventoryRepository inventoryRepository) {
        this.inventoryRepository = inventoryRepository;
    }

    public List<InventoryItem> getAllInventory() {
        return inventoryRepository.findAll();
    }

    public InventoryItem getByProductId(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new IllegalArgumentException("Inventory not found for productId: " + productId));
    }

    public InventoryItem updateStock(Long productId, int quantity) {
        InventoryItem item = inventoryRepository.findByProductId(productId)
                .orElseGet(() -> new InventoryItem(productId, "Product #" + productId, 0));
        item.setStockQuantity(Math.max(0, quantity));
        return inventoryRepository.save(item);
    }

    public InventoryItem deductStock(Long productId, int quantity) {
        InventoryItem item = inventoryRepository.findByProductId(productId)
                .orElseGet(() -> new InventoryItem(productId, "Product #" + productId, 25));
        if (item.getStockQuantity() < quantity) {
            throw new IllegalArgumentException("Insufficient stock for " + item.getProductName());
        }
        item.setStockQuantity(item.getStockQuantity() - quantity);
        return inventoryRepository.save(item);
    }

    public InventoryItem createOrUpdate(InventoryItem incoming) {
        return inventoryRepository.findByProductId(incoming.getProductId())
                .map(existing -> {
                    existing.setProductName(incoming.getProductName());
                    existing.setStockQuantity(incoming.getStockQuantity());
                    return inventoryRepository.save(existing);
                })
                .orElseGet(() -> inventoryRepository.save(incoming));
    }
}
