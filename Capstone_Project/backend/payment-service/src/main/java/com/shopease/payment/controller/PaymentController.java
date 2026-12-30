package com.shopease.payment.controller;

import com.shopease.payment.entity.Payment;
import com.shopease.payment.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@Tag(name = "Payments", description = "Online payment processing and transaction history APIs")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    @Operation(summary = "Process payment for an order")
    public ResponseEntity<Payment> pay(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody Map<String, Object> body) {
        Long orderId = Long.valueOf(String.valueOf(body.get("orderId")));
        String orderNumber = body.get("orderNumber") != null ? String.valueOf(body.get("orderNumber")) : null;
        BigDecimal amount = new BigDecimal(String.valueOf(body.get("amount")));
        String method = body.get("method") != null ? String.valueOf(body.get("method")) : "CARD";
        String shippingAddress = body.get("shippingAddress") != null ? String.valueOf(body.get("shippingAddress")) : "";

        Payment payment = paymentService.processPayment(userId, orderId, orderNumber, amount, method, shippingAddress);
        return ResponseEntity.status(HttpStatus.CREATED).body(payment);
    }

    @GetMapping("/order/{orderId}")
    @Operation(summary = "Get payment details by order ID")
    public ResponseEntity<Payment> getByOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.getPaymentByOrderId(orderId));
    }

    @GetMapping("/my")
    @Operation(summary = "Get logged-in customer's payment history")
    public ResponseEntity<List<Payment>> getMyPayments(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(paymentService.getPaymentsByUser(userId));
    }
}
