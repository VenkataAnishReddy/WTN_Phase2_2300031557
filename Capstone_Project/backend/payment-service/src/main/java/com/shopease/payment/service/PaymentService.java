package com.shopease.payment.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopease.payment.entity.Payment;
import com.shopease.payment.repository.PaymentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class PaymentService {

    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);

    private final PaymentRepository paymentRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${kafka.enabled:false}")
    private boolean kafkaEnabled = false;

    @Value("${order.service.url:http://localhost:9104}")
    private String orderServiceUrl = "http://localhost:9104";

    @Value("${delivery.service.url:http://localhost:9107}")
    private String deliveryServiceUrl = "http://localhost:9107";

    public PaymentService(PaymentRepository paymentRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.paymentRepository = paymentRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    public void setKafkaEnabled(boolean kafkaEnabled) {
        this.kafkaEnabled = kafkaEnabled;
    }

    public Payment processPayment(Long userId, Long orderId, String orderNumber,
                                  BigDecimal amount, String method, String shippingAddress) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Payment amount must be greater than zero");
        }

        Payment payment = new Payment();
        payment.setTransactionRef("TXN-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase());
        payment.setOrderId(orderId);
        payment.setOrderNumber(orderNumber != null ? orderNumber : "ORD-" + orderId);
        payment.setUserId(userId);
        payment.setAmount(amount);
        payment.setMethod(method != null ? method.toUpperCase() : "CARD");
        payment.setStatus("SUCCESS");
        payment.setShippingAddress(shippingAddress);

        Payment saved = paymentRepository.save(payment);
        publishPaymentCompletedEvent(saved);
        return saved;
    }

    private void publishPaymentCompletedEvent(Payment payment) {
        if (kafkaEnabled) {
            try {
                Map<String, Object> event = new HashMap<>();
                event.put("paymentId", payment.getId());
                event.put("transactionRef", payment.getTransactionRef());
                event.put("orderId", payment.getOrderId());
                event.put("orderNumber", payment.getOrderNumber());
                event.put("userId", payment.getUserId());
                event.put("amount", payment.getAmount());
                event.put("method", payment.getMethod());
                event.put("status", payment.getStatus());
                event.put("shippingAddress", payment.getShippingAddress() != null ? payment.getShippingAddress() : "");

                String json = objectMapper.writeValueAsString(event);
                kafkaTemplate.send("payment-completed", payment.getOrderNumber(), json);
                log.info("Published Kafka event 'payment-completed' for order {}", payment.getOrderNumber());
                return;
            } catch (Exception e) {
                log.warn("Kafka unavailable, falling back to REST payment sync: {}", e.getMessage());
            }
        }

        // Direct REST fallback when running locally without Apache Kafka
        try {
            restTemplate.put(orderServiceUrl + "/api/orders/" + payment.getOrderId() + "/paid", null);
            log.info("Marked order {} as PAID via REST", payment.getOrderNumber());
        } catch (Exception e) {
            log.warn("Could not mark order {} as paid via REST: {}", payment.getOrderId(), e.getMessage());
        }

        try {
            restTemplate.postForObject(deliveryServiceUrl + "/api/delivery", Map.of(
                    "orderId", payment.getOrderId(),
                    "orderNumber", payment.getOrderNumber(),
                    "shippingAddress", payment.getShippingAddress() != null ? payment.getShippingAddress() : ""
            ), Object.class);
            log.info("Initialized delivery tracking for order {} via REST", payment.getOrderNumber());
        } catch (Exception e) {
            log.warn("Could not initialize delivery for order {} via REST: {}", payment.getOrderId(), e.getMessage());
        }
    }

    public Payment getPaymentByOrderId(Long orderId) {
        return paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Payment not found for orderId: " + orderId));
    }

    public List<Payment> getPaymentsByUser(Long userId) {
        return paymentRepository.findByUserIdOrderByPaidAtDesc(userId);
    }
}
