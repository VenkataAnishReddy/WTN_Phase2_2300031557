package com.shopease.order.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopease.order.dto.OrderItemDto;
import com.shopease.order.dto.PlaceOrderRequest;
import com.shopease.order.entity.Order;
import com.shopease.order.entity.OrderItem;
import com.shopease.order.repository.OrderRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.*;

@Service
public class OrderService {

    private static final Logger log = LoggerFactory.getLogger(OrderService.class);

    private final OrderRepository orderRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${kafka.enabled:false}")
    private boolean kafkaEnabled = false;

    @Value("${inventory.service.url:http://localhost:9106}")
    private String inventoryServiceUrl = "http://localhost:9106";

    public OrderService(OrderRepository orderRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.orderRepository = orderRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    public void setKafkaEnabled(boolean kafkaEnabled) {
        this.kafkaEnabled = kafkaEnabled;
    }

    public Order placeOrder(Long userId, String email, PlaceOrderRequest request) {
        Order order = new Order();
        order.setOrderNumber("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        order.setUserId(userId);
        order.setCustomerEmail(email);
        order.setShippingAddress(request.getShippingAddress());
        order.setPhone(request.getPhone());
        order.setStatus("ORDER_PLACED");
        order.setPaymentStatus("PENDING");

        BigDecimal total = BigDecimal.ZERO;
        for (OrderItemDto dto : request.getItems()) {
            OrderItem item = new OrderItem();
            item.setProductId(dto.getProductId());
            item.setProductName(dto.getProductName());
            item.setPrice(dto.getPrice());
            item.setQuantity(dto.getQuantity());
            item.setImageUrl(dto.getImageUrl());
            order.addItem(item);
            total = total.add(dto.getPrice().multiply(BigDecimal.valueOf(dto.getQuantity())));
        }
        order.setTotalAmount(total);

        Order saved = orderRepository.save(order);
        publishOrderPlacedEvent(saved);
        return saved;
    }

    private void publishOrderPlacedEvent(Order order) {
        if (kafkaEnabled) {
            try {
                Map<String, Object> event = new HashMap<>();
                event.put("orderId", order.getId());
                event.put("orderNumber", order.getOrderNumber());
                event.put("userId", order.getUserId());
                event.put("totalAmount", order.getTotalAmount());
                event.put("shippingAddress", order.getShippingAddress());
                event.put("items", order.getItems().stream().map(i -> Map.of(
                        "productId", i.getProductId(),
                        "productName", i.getProductName(),
                        "quantity", i.getQuantity()
                )).toList());

                String json = objectMapper.writeValueAsString(event);
                kafkaTemplate.send("order-placed", order.getOrderNumber(), json);
                log.info("Published Kafka event 'order-placed' for {}", order.getOrderNumber());
                return;
            } catch (Exception e) {
                log.warn("Kafka unavailable, falling back to REST stock deduction: {}", e.getMessage());
            }
        }

        // Direct REST fallback when running locally without Apache Kafka
        for (OrderItem item : order.getItems()) {
            try {
                restTemplate.put(
                        inventoryServiceUrl + "/api/inventory/" + item.getProductId() + "/deduct",
                        Map.of("quantity", item.getQuantity())
                );
                log.info("Deducted {} unit(s) for productId {} via REST", item.getQuantity(), item.getProductId());
            } catch (Exception e) {
                log.warn("Could not deduct stock for productId {} via REST: {}", item.getProductId(), e.getMessage());
            }
        }
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with id: " + id));
    }

    public void markOrderPaid(Long orderId) {
        orderRepository.findById(orderId).ifPresent(order -> {
            order.setPaymentStatus("PAID");
            if ("ORDER_PLACED".equals(order.getStatus())) {
                order.setStatus("CONFIRMED");
            }
            orderRepository.save(order);
            log.info("Updated order {} paymentStatus=PAID, status={}", order.getOrderNumber(), order.getStatus());
        });
    }

    public void updateOrderStatus(Long orderId, String status) {
        orderRepository.findById(orderId).ifPresent(order -> {
            order.setStatus(status);
            orderRepository.save(order);
            log.info("Synced order {} status to {}", order.getOrderNumber(), status);
        });
    }
}
