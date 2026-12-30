package com.shopease.auth.service;

import com.shopease.auth.dto.AuthResponse;
import com.shopease.auth.dto.RegisterRequest;
import com.shopease.auth.entity.User;
import com.shopease.auth.repository.UserRepository;
import com.shopease.auth.security.JwtService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    @Test
    void registerShouldCreateCustomerAndReturnToken() {
        RegisterRequest req = new RegisterRequest();
        req.setName("Ananya");
        req.setEmail("ananya@example.com");
        req.setPassword("secret123");

        User saved = new User("Ananya", "ananya@example.com", "hashed", "ROLE_CUSTOMER", null, null);
        saved.setId(10L);

        when(userRepository.existsByEmail("ananya@example.com")).thenReturn(false);
        when(passwordEncoder.encode("secret123")).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenReturn(saved);
        when(jwtService.generateToken(10L, "ananya@example.com", "ROLE_CUSTOMER")).thenReturn("mock-jwt");

        AuthResponse res = authService.register(req);

        assertEquals("mock-jwt", res.getToken());
        assertEquals("ROLE_CUSTOMER", res.getRole());
        verify(userRepository).save(any(User.class));
    }

    @Test
    void registerShouldThrowWhenEmailExists() {
        RegisterRequest req = new RegisterRequest();
        req.setEmail("dup@example.com");
        when(userRepository.existsByEmail("dup@example.com")).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> authService.register(req));
    }
}
