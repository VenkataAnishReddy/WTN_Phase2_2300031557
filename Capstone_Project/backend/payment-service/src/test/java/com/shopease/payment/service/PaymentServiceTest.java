package com.shopease.payment.service;

import com.shopease.payment.entity.Payment;
import com.shopease.payment.repository.PaymentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;
    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @InjectMocks
    private PaymentService paymentService;

    @Test
    void processPaymentShouldGenerateRefAndPublishEvent() {
        when(paymentRepository.save(any(Payment.class))).thenAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setId(5L);
            return p;
        });

        paymentService.setKafkaEnabled(true);
        Payment payment = paymentService.processPayment(
                2L, 1L, "ORD-ABC12345", BigDecimal.valueOf(3499), "UPI", "Vijayawada");

        assertEquals("SUCCESS", payment.getStatus());
        assertTrue(payment.getTransactionRef().startsWith("TXN-"));
        verify(kafkaTemplate).send(eq("payment-completed"), eq("ORD-ABC12345"), anyString());
    }

    @Test
    void processPaymentShouldRejectZeroAmount() {
        assertThrows(IllegalArgumentException.class, () ->
                paymentService.processPayment(2L, 1L, "ORD-1", BigDecimal.ZERO, "CARD", "Address"));
    }
}
