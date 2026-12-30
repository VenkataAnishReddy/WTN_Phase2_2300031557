package com.shopease.inventory.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopease.inventory.service.InventoryService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class OrderEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(OrderEventConsumer.class);
    private final InventoryService inventoryService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public OrderEventConsumer(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @KafkaListener(topics = "order-placed", groupId = "inventory-service-group")
    public void handleOrderPlaced(String message) {
        try {
            JsonNode event = objectMapper.readTree(message);
            JsonNode items = event.get("items");
            if (items != null && items.isArray()) {
                for (JsonNode item : items) {
                    Long productId = item.get("productId").asLong();
                    int quantity = item.get("quantity").asInt();
                    inventoryService.deductStock(productId, quantity);
                    log.info("Deducted {} unit(s) for productId {}", quantity, productId);
                }
            }
        } catch (Exception e) {
            log.error("Failed to process order-placed event in InventoryService: {}", e.getMessage());
        }
    }
}
