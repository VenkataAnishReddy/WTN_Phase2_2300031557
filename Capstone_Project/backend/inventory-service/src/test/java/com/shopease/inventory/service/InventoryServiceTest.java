package com.shopease.inventory.service;

import com.shopease.inventory.entity.InventoryItem;
import com.shopease.inventory.repository.InventoryRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InventoryServiceTest {

    @Mock
    private InventoryRepository inventoryRepository;

    @InjectMocks
    private InventoryService inventoryService;

    @Test
    void deductStockShouldReduceQuantity() {
        InventoryItem item = new InventoryItem(1L, "Headphones", 20);
        when(inventoryRepository.findByProductId(1L)).thenReturn(Optional.of(item));
        when(inventoryRepository.save(any(InventoryItem.class))).thenAnswer(inv -> inv.getArgument(0));

        InventoryItem updated = inventoryService.deductStock(1L, 3);
        assertEquals(17, updated.getStockQuantity());
    }

    @Test
    void deductStockShouldFailWhenInsufficient() {
        InventoryItem item = new InventoryItem(1L, "Headphones", 2);
        when(inventoryRepository.findByProductId(1L)).thenReturn(Optional.of(item));

        assertThrows(IllegalArgumentException.class, () -> inventoryService.deductStock(1L, 5));
    }
}
