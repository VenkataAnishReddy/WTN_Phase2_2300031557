package com.shopease.delivery.service;

import com.shopease.delivery.entity.Delivery;
import com.shopease.delivery.repository.DeliveryRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DeliveryServiceTest {

    @Mock
    private DeliveryRepository deliveryRepository;
    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @InjectMocks
    private DeliveryService deliveryService;

    @Test
    void updateStageShouldAdvanceStageAndRecordHistory() {
        Delivery delivery = new Delivery();
        delivery.setOrderId(10L);
        delivery.setOrderNumber("ORD-10");
        delivery.setTrackingNumber("TRK-12345678");
        delivery.setCurrentStage("CONFIRMED");

        when(deliveryRepository.findByOrderId(10L)).thenReturn(Optional.of(delivery));
        when(deliveryRepository.save(any(Delivery.class))).thenAnswer(inv -> inv.getArgument(0));

        deliveryService.setKafkaEnabled(true);
        Delivery updated = deliveryService.updateStage(10L, "SHIPPED", "Hyderabad Hub", "In transit");

        assertEquals("SHIPPED", updated.getCurrentStage());
        assertEquals(1, updated.getHistory().size());
        verify(kafkaTemplate).send(eq("delivery-updated"), eq("ORD-10"), anyString());
    }

    @Test
    void updateStageShouldRejectInvalidStage() {
        assertThrows(IllegalArgumentException.class,
                () -> deliveryService.updateStage(10L, "INVALID_STAGE", "", ""));
    }
}
