package com.shopease.cart.service;

import com.shopease.cart.entity.CartItem;
import com.shopease.cart.repository.CartItemRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CartServiceTest {

    @Mock
    private CartItemRepository cartItemRepository;

    @InjectMocks
    private CartService cartService;

    @Test
    void addToCartShouldIncrementQuantityIfItemExists() {
        CartItem existing = new CartItem(2L, 1L, "Watch", BigDecimal.valueOf(36999), "", 1);
        CartItem incoming = new CartItem(2L, 1L, "Watch", BigDecimal.valueOf(36999), "", 2);

        when(cartItemRepository.findByUserIdAndProductId(2L, 1L)).thenReturn(Optional.of(existing));
        when(cartItemRepository.save(any(CartItem.class))).thenAnswer(inv -> inv.getArgument(0));

        CartItem result = cartService.addToCart(2L, incoming);
        assertEquals(3, result.getQuantity());
    }
}
