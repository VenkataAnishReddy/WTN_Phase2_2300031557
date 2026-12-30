package com.shopease.order.service;

import com.shopease.order.dto.OrderItemDto;
import com.shopease.order.dto.PlaceOrderRequest;
import com.shopease.order.entity.Order;
import com.shopease.order.repository.OrderRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;
    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @InjectMocks
    private OrderService orderService;

    @Test
    void placeOrderWithThreeProductsShouldCalculateTotalAndPublishEvent() {
        OrderItemDto i1 = new OrderItemDto();
        i1.setProductId(1L); i1.setProductName("Headphones"); i1.setPrice(BigDecimal.valueOf(1000)); i1.setQuantity(1);
        OrderItemDto i2 = new OrderItemDto();
        i2.setProductId(2L); i2.setProductName("Watch"); i2.setPrice(BigDecimal.valueOf(2000)); i2.setQuantity(2);
        OrderItemDto i3 = new OrderItemDto();
        i3.setProductId(3L); i3.setProductName("Book"); i3.setPrice(BigDecimal.valueOf(500)); i3.setQuantity(1);

        PlaceOrderRequest request = new PlaceOrderRequest();
        request.setShippingAddress("42 MG Road, Vijayawada");
        request.setPhone("9876543210");
        request.setItems(List.of(i1, i2, i3));

        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> {
            Order o = inv.getArgument(0);
            o.setId(1L);
            return o;
        });

        orderService.setKafkaEnabled(true);
        Order order = orderService.placeOrder(2L, "customer@shopease.com", request);

        assertEquals(3, order.getItems().size());
        assertEquals(BigDecimal.valueOf(5500), order.getTotalAmount());
        assertEquals("ORDER_PLACED", order.getStatus());
        assertEquals("PENDING", order.getPaymentStatus());
        verify(kafkaTemplate).send(eq("order-placed"), anyString(), anyString());
    }
}
