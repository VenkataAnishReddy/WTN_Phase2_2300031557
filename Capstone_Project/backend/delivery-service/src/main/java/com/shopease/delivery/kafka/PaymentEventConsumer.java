package com.shopease.delivery.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopease.delivery.service.DeliveryService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class PaymentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(PaymentEventConsumer.class);
    private final DeliveryService deliveryService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public PaymentEventConsumer(DeliveryService deliveryService) {
        this.deliveryService = deliveryService;
    }

    @KafkaListener(topics = "payment-completed", groupId = "delivery-service-group")
    public void handlePaymentCompleted(String message) {
        try {
            JsonNode event = objectMapper.readTree(message);
            Long orderId = event.get("orderId").asLong();
            String orderNumber = event.has("orderNumber") ? event.get("orderNumber").asText() : "ORD-" + orderId;
            String shippingAddress = event.has("shippingAddress") ? event.get("shippingAddress").asText() : "";
            deliveryService.createDelivery(orderId, orderNumber, shippingAddress);
            log.info("Created delivery tracking record for paid order {}", orderNumber);
        } catch (Exception e) {
            log.error("Failed to process payment-completed event in DeliveryService: {}", e.getMessage());
        }
    }
}
