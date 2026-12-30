package com.shopease.delivery.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopease.delivery.entity.Delivery;
import com.shopease.delivery.entity.DeliveryHistory;
import com.shopease.delivery.repository.DeliveryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class DeliveryService {

    private static final Logger log = LoggerFactory.getLogger(DeliveryService.class);

    public static final List<String> STAGES = List.of(
            "ORDER_PLACED", "CONFIRMED", "PACKED", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"
    );

    private final DeliveryRepository deliveryRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${kafka.enabled:false}")
    private boolean kafkaEnabled = false;

    @Value("${order.service.url:http://localhost:9104}")
    private String orderServiceUrl = "http://localhost:9104";

    public DeliveryService(DeliveryRepository deliveryRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.deliveryRepository = deliveryRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    public void setKafkaEnabled(boolean kafkaEnabled) {
        this.kafkaEnabled = kafkaEnabled;
    }

    public Delivery createDelivery(Long orderId, String orderNumber, String shippingAddress) {
        return deliveryRepository.findByOrderId(orderId).orElseGet(() -> {
            Delivery delivery = new Delivery();
            delivery.setOrderId(orderId);
            delivery.setOrderNumber(orderNumber != null ? orderNumber : "ORD-" + orderId);
            delivery.setTrackingNumber("TRK-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            delivery.setCurrentStage("CONFIRMED");
            delivery.setShippingAddress(shippingAddress);
            delivery.setEstimatedDelivery(LocalDate.now().plusDays(4).toString());
            delivery.addHistory(new DeliveryHistory("ORDER_PLACED", "Online Store", "Order placed successfully by customer"));
            delivery.addHistory(new DeliveryHistory("CONFIRMED", "Payment Hub", "Payment verified and order confirmed"));
            return deliveryRepository.save(delivery);
        });
    }

    public Delivery getByOrderId(Long orderId) {
        return deliveryRepository.findByOrderId(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Delivery record not found for orderId: " + orderId));
    }

    public List<Delivery> getAllDeliveries() {
        return deliveryRepository.findAll();
    }

    public Delivery updateStage(Long orderId, String stage, String location, String message) {
        String normalizedStage = stage.toUpperCase();
        if (!STAGES.contains(normalizedStage)) {
            throw new IllegalArgumentException("Invalid delivery stage: " + stage);
        }

        Delivery delivery = getByOrderId(orderId);
        delivery.setCurrentStage(normalizedStage);
        delivery.addHistory(new DeliveryHistory(
                normalizedStage,
                location != null && !location.isBlank() ? location : defaultLocationFor(normalizedStage),
                message != null && !message.isBlank() ? message : defaultMessageFor(normalizedStage)
        ));

        Delivery saved = deliveryRepository.save(delivery);
        publishDeliveryUpdated(saved);
        return saved;
    }

    private void publishDeliveryUpdated(Delivery delivery) {
        if (kafkaEnabled) {
            try {
                String json = objectMapper.writeValueAsString(Map.of(
                        "orderId", delivery.getOrderId(),
                        "orderNumber", delivery.getOrderNumber(),
                        "stage", delivery.getCurrentStage(),
                        "trackingNumber", delivery.getTrackingNumber()
                ));
                kafkaTemplate.send("delivery-updated", delivery.getOrderNumber(), json);
                log.info("Published Kafka event 'delivery-updated' for order {} -> {}",
                        delivery.getOrderNumber(), delivery.getCurrentStage());
                return;
            } catch (Exception e) {
                log.warn("Kafka unavailable, falling back to REST order status sync: {}", e.getMessage());
            }
        }

        // Direct REST fallback when running locally without Apache Kafka
        try {
            restTemplate.put(
                    orderServiceUrl + "/api/orders/" + delivery.getOrderId() + "/status",
                    Map.of("status", delivery.getCurrentStage())
            );
            log.info("Synced order {} status to {} via REST", delivery.getOrderNumber(), delivery.getCurrentStage());
        } catch (Exception e) {
            log.warn("Could not sync order {} status via REST: {}", delivery.getOrderId(), e.getMessage());
        }
    }

    private String defaultLocationFor(String stage) {
        return switch (stage) {
            case "PACKED" -> "Hyderabad Fulfillment Center";
            case "SHIPPED" -> "Regional Logistics Hub";
            case "OUT_FOR_DELIVERY" -> "Local Delivery Station";
            case "DELIVERED" -> "Customer Address";
            default -> "ShopEase Warehouse";
        };
    }

    private String defaultMessageFor(String stage) {
        return switch (stage) {
            case "CONFIRMED" -> "Order confirmed and queued for packing";
            case "PACKED" -> "Items packed and quality checked";
            case "SHIPPED" -> "Package handed over to courier partner";
            case "OUT_FOR_DELIVERY" -> "Delivery executive is on the way";
            case "DELIVERED" -> "Package delivered successfully";
            default -> "Order status updated";
        };
    }
}
