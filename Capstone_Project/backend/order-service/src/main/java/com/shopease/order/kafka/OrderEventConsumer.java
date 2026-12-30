package com.shopease.order.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopease.order.service.OrderService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class OrderEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(OrderEventConsumer.class);
    private final OrderService orderService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public OrderEventConsumer(OrderService orderService) {
        this.orderService = orderService;
    }

    @KafkaListener(topics = "payment-completed", groupId = "order-service-group")
    public void handlePaymentCompleted(String message) {
        try {
            JsonNode event = objectMapper.readTree(message);
            Long orderId = event.get("orderId").asLong();
            orderService.markOrderPaid(orderId);
        } catch (Exception e) {
            log.error("Failed to process payment-completed event: {}", e.getMessage());
        }
    }

    @KafkaListener(topics = "delivery-updated", groupId = "order-service-group")
    public void handleDeliveryUpdated(String message) {
        try {
            JsonNode event = objectMapper.readTree(message);
            Long orderId = event.get("orderId").asLong();
            String stage = event.get("stage").asText();
            orderService.updateOrderStatus(orderId, stage);
        } catch (Exception e) {
            log.error("Failed to process delivery-updated event: {}", e.getMessage());
        }
    }
}
