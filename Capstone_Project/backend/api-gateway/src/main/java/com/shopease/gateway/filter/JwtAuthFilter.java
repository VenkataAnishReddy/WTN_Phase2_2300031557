package com.shopease.gateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;

/**
 * Global JWT validation filter for the API Gateway.
 * Public endpoints pass through; protected endpoints require a valid Bearer JWT.
 * Verified user claims are forwarded to downstream services via HTTP headers.
 */
@Component
public class JwtAuthFilter implements GlobalFilter, Ordered {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();
        HttpMethod method = request.getMethod();

        // Allow CORS preflight requests
        if (method == HttpMethod.OPTIONS) {
            return chain.filter(exchange);
        }

        // Allow public routes without a token
        if (isPublicRoute(path, method)) {
            return chain.filter(exchange);
        }

        // Check Authorization header
        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return unauthorized(exchange, "Missing or invalid Authorization header");
        }

        String token = authHeader.substring(7);
        try {
            SecretKey key = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
            Claims claims = Jwts.parser()
                    .verifyWith(key)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();

            String userId = String.valueOf(claims.get("userId"));
            String email = claims.getSubject();
            String role = String.valueOf(claims.get("role"));

            // Check admin-only endpoints
            if (isAdminRoute(path, method) && !"ROLE_ADMIN".equals(role)) {
                return forbidden(exchange, "Admin access required");
            }

            // Forward user details to downstream microservices
            ServerHttpRequest mutated = request.mutate()
                    .header("X-User-Id", userId)
                    .header("X-User-Email", email)
                    .header("X-User-Role", role)
                    .build();

            return chain.filter(exchange.mutate().request(mutated).build());
        } catch (Exception e) {
            return unauthorized(exchange, "Invalid or expired JWT token");
        }
    }

    private boolean isPublicRoute(String path, HttpMethod method) {
        if (path.startsWith("/api/auth/register") || path.startsWith("/api/auth/login")) {
            return true;
        }
        if (method == HttpMethod.GET && (
                path.startsWith("/api/products") ||
                path.startsWith("/api/categories") ||
                path.startsWith("/api/inventory"))) {
            return true;
        }
        return path.contains("/swagger-ui") || path.contains("/v3/api-docs");
    }

    private boolean isAdminRoute(String path, HttpMethod method) {
        if ((path.startsWith("/api/products") && !path.contains("/reviews")) ||
                path.startsWith("/api/categories")) {
            return method == HttpMethod.POST || method == HttpMethod.PUT || method == HttpMethod.DELETE;
        }
        if (path.startsWith("/api/inventory") && (method == HttpMethod.POST || method == HttpMethod.PUT)) {
            return true;
        }
        if (path.startsWith("/api/delivery/") && method == HttpMethod.PUT) {
            return true;
        }
        return false;
    }

    private Mono<Void> unauthorized(ServerWebExchange exchange, String message) {
        return writeError(exchange, HttpStatus.UNAUTHORIZED, message);
    }

    private Mono<Void> forbidden(ServerWebExchange exchange, String message) {
        return writeError(exchange, HttpStatus.FORBIDDEN, message);
    }

    private Mono<Void> writeError(ServerWebExchange exchange, HttpStatus status, String message) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(status);
        response.getHeaders().setContentType(MediaType.APPLICATION_JSON);
        String body = "{\"error\":\"" + message + "\"}";
        return response.writeWith(Mono.just(response.bufferFactory()
                .wrap(body.getBytes(StandardCharsets.UTF_8))));
    }

    @Override
    public int getOrder() {
        return -1;
    }
}
