-- =====================================================================
-- ShopEase E-Commerce Platform - Complete MySQL Database Setup
-- Compatible with MySQL Workbench 8.0 (Local instance MySQL80)
-- How to run: Open this file in MySQL Workbench and click Execute (⚡)
-- =====================================================================

-- 1. AUTH SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_auth;
USE shopease_auth;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL DEFAULT 'ROLE_CUSTOMER',
    phone VARCHAR(255),
    address VARCHAR(255),
    created_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id)
);
-- Note: Admin (admin@shopease.com / admin123) and Customer
-- (customer@shopease.com / customer123) are auto-seeded with BCrypt
-- hashed passwords by auth-service DataSeeder on first startup.

-- 2. PRODUCT SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_product;
USE shopease_product;

CREATE TABLE IF NOT EXISTS categories (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL UNIQUE,
    description VARCHAR(255),
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS products (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(1000),
    price DECIMAL(38,2) NOT NULL,
    original_price DECIMAL(38,2),
    image_url VARCHAR(255),
    brand VARCHAR(255),
    category_id BIGINT,
    rating DOUBLE NOT NULL DEFAULT 0.0,
    review_count INT NOT NULL DEFAULT 0,
    stock_quantity INT NOT NULL DEFAULT 25,
    featured BIT(1) NOT NULL DEFAULT b'0',
    PRIMARY KEY (id),
    CONSTRAINT fk_product_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT NOT NULL AUTO_INCREMENT,
    product_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    user_name VARCHAR(255) NOT NULL,
    rating INT NOT NULL,
    comment VARCHAR(600),
    created_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS wishlist_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    added_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uk_wishlist_user_product (user_id, product_id),
    CONSTRAINT fk_wishlist_product FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Seed Categories (safe to re-run)
INSERT IGNORE INTO categories (id, name, description) VALUES
(1, 'Electronics', 'Smartphones, audio, laptops & gadgets'),
(2, 'Fashion', 'Trendy apparel, footwear & essentials'),
(3, 'Home & Living', 'Modern decor, kitchen & workspace gear'),
(4, 'Books', 'Bestselling tech, fiction & productivity reads'),
(5, 'Accessories', 'Watches, bags, sunglasses & everyday carry');

-- Seed 12 Products (safe to re-run)
INSERT IGNORE INTO products (id, name, description, price, original_price, image_url, brand, category_id, rating, review_count, stock_quantity, featured) VALUES
(1, 'Sony WH-1000XM5 Headphones', 'Industry-leading noise cancelling wireless headphones with 30-hour battery life and crystal clear hands-free calling.', 24999.00, 29990.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', 'Sony', 1, 4.8, 124, 30, b'1'),
(2, 'Apple Watch Series 9', 'Advanced health sensors, bright Always-On Retina display, crash detection, and seamless fitness tracking.', 36999.00, 41900.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', 'Apple', 1, 4.7, 98, 22, b'1'),
(3, 'Mechanical Gaming Keyboard', 'Compact 75% wireless mechanical keyboard with tactile switches, aluminum frame, and customizable RGB backlight.', 5499.00, 7999.00, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80', 'Keychron', 1, 4.6, 65, 40, b'0'),
(4, 'Ultra-Boost Running Shoes', 'Lightweight breathable knit running shoes with responsive cushioning designed for daily runs and comfort.', 6999.00, 9999.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', 'Nike', 2, 4.7, 142, 35, b'1'),
(5, 'Classic Denim Jacket', 'Timeless tailored cotton denim jacket with brushed metal buttons and soft interior lining.', 2899.00, 3999.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', 'Levi''s', 2, 4.4, 54, 28, b'0'),
(6, 'Minimalist Cotton Hoodie', 'Heavyweight 400 GSM combed cotton pullover hoodie with relaxed fit and kangaroo pocket.', 1899.00, 2799.00, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80', 'Uniqlo', 2, 4.5, 81, 45, b'0'),
(7, 'Ceramic Pour-Over Coffee Set', 'Handcrafted matte ceramic coffee dripper and carafe for smooth cafe-style morning brews.', 2199.00, 2999.00, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80', 'Fellow', 3, 4.8, 39, 25, b'1'),
(8, 'LED Architect Desk Lamp', 'Adjustable warm-to-cool LED desk lamp with touch dimmer and built-in USB charging port.', 1699.00, 2499.00, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80', 'Philips', 3, 4.5, 47, 50, b'0'),
(9, 'Spring Boot in Action', 'Comprehensive practical guide to building cloud-native Java microservices and REST APIs with Spring Boot.', 899.00, 1299.00, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80', 'Manning', 4, 4.9, 112, 60, b'0'),
(10, 'Clean Code Handbook', 'Essential principles, patterns, and practices of agile software craftsmanship for modern developers.', 749.00, 1099.00, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80', 'Pearson', 4, 4.8, 203, 75, b'1'),
(11, 'Leather Everyday Backpack', 'Water-resistant vegan leather backpack with padded 16-inch laptop compartment and hidden anti-theft pocket.', 3499.00, 4999.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', 'Fossil', 5, 4.6, 73, 30, b'1'),
(12, 'Polarized Aviator Sunglasses', 'UV400 polarized lenses housed in a feather-light titanium frame for crisp outdoor vision.', 2499.00, 3499.00, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', 'Ray-Ban', 5, 4.5, 61, 40, b'0');

-- Seed Sample Reviews
INSERT IGNORE INTO reviews (id, product_id, user_id, user_name, rating, comment) VALUES
(1, 1, 2, 'Aarav Sharma', 5, 'Incredible sound clarity and noise cancellation. Worth every rupee!'),
(2, 1, 3, 'Priya Patel', 4, 'Super comfortable for long study and work sessions. Battery lasts all week.');

-- 3. CART SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_cart;
USE shopease_cart;

CREATE TABLE IF NOT EXISTS cart_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    price DECIMAL(38,2) NOT NULL,
    image_url VARCHAR(255),
    quantity INT NOT NULL DEFAULT 1,
    PRIMARY KEY (id),
    UNIQUE KEY uk_cart_user_product (user_id, product_id)
);

-- 4. ORDER SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_order;
USE shopease_order;

CREATE TABLE IF NOT EXISTS orders (
    id BIGINT NOT NULL AUTO_INCREMENT,
    order_number VARCHAR(255) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    customer_email VARCHAR(255),
    shipping_address VARCHAR(255) NOT NULL,
    phone VARCHAR(255),
    total_amount DECIMAL(38,2) NOT NULL,
    status VARCHAR(255) NOT NULL DEFAULT 'ORDER_PLACED',
    payment_status VARCHAR(255) NOT NULL DEFAULT 'PENDING',
    created_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    price DECIMAL(38,2) NOT NULL,
    quantity INT NOT NULL,
    image_url VARCHAR(255),
    order_id BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_order_item_order FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- 5. PAYMENT SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_payment;
USE shopease_payment;

CREATE TABLE IF NOT EXISTS payments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    transaction_ref VARCHAR(255) NOT NULL UNIQUE,
    order_id BIGINT NOT NULL,
    order_number VARCHAR(255),
    user_id BIGINT NOT NULL,
    amount DECIMAL(38,2) NOT NULL,
    method VARCHAR(255) NOT NULL,
    status VARCHAR(255) NOT NULL,
    shipping_address VARCHAR(255),
    paid_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id)
);

-- 6. INVENTORY SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_inventory;
USE shopease_inventory;

CREATE TABLE IF NOT EXISTS inventory (
    id BIGINT NOT NULL AUTO_INCREMENT,
    product_id BIGINT NOT NULL UNIQUE,
    product_name VARCHAR(255) NOT NULL,
    stock_quantity INT NOT NULL,
    low_stock_threshold INT NOT NULL DEFAULT 5,
    updated_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id)
);

-- Seed Inventory matching the 12 products (safe to re-run)
INSERT IGNORE INTO inventory (id, product_id, product_name, stock_quantity, low_stock_threshold) VALUES
(1, 1, 'Sony WH-1000XM5 Headphones', 30, 5),
(2, 2, 'Apple Watch Series 9', 22, 5),
(3, 3, 'Mechanical Gaming Keyboard', 40, 5),
(4, 4, 'Ultra-Boost Running Shoes', 35, 5),
(5, 5, 'Classic Denim Jacket', 28, 5),
(6, 6, 'Minimalist Cotton Hoodie', 45, 5),
(7, 7, 'Ceramic Pour-Over Coffee Set', 25, 5),
(8, 8, 'LED Architect Desk Lamp', 50, 5),
(9, 9, 'Spring Boot in Action', 60, 5),
(10, 10, 'Clean Code Handbook', 75, 5),
(11, 11, 'Leather Everyday Backpack', 30, 5),
(12, 12, 'Polarized Aviator Sunglasses', 40, 5);

-- 7. DELIVERY SERVICE DATABASE
CREATE DATABASE IF NOT EXISTS shopease_delivery;
USE shopease_delivery;

CREATE TABLE IF NOT EXISTS deliveries (
    id BIGINT NOT NULL AUTO_INCREMENT,
    order_id BIGINT NOT NULL UNIQUE,
    order_number VARCHAR(255),
    tracking_number VARCHAR(255),
    current_stage VARCHAR(255) NOT NULL DEFAULT 'ORDER_PLACED',
    shipping_address VARCHAR(255),
    courier_partner VARCHAR(255) DEFAULT 'ShopEase Express',
    estimated_delivery VARCHAR(255),
    updated_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS delivery_history (
    id BIGINT NOT NULL AUTO_INCREMENT,
    stage VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    message VARCHAR(255),
    timestamp DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    delivery_id BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT fk_delivery_history FOREIGN KEY (delivery_id) REFERENCES deliveries(id)
);

SELECT 'ShopEase MySQL setup complete! All 7 databases created.' AS status;
