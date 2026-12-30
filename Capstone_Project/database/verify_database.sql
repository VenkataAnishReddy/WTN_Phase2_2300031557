-- =====================================================================
-- ShopEase - Quick Verification Queries for MySQL Workbench
-- Run this anytime to inspect your data across all 7 microservices.
-- =====================================================================

SHOW DATABASES LIKE 'shopease_%';

SELECT * FROM shopease_auth.users;
SELECT * FROM shopease_product.categories;
SELECT id, name, brand, price, stock_quantity, rating FROM shopease_product.products;
SELECT * FROM shopease_product.reviews;
SELECT * FROM shopease_product.wishlist_items;
SELECT * FROM shopease_cart.cart_items;
SELECT * FROM shopease_order.orders;
SELECT * FROM shopease_order.order_items;
SELECT * FROM shopease_payment.payments;
SELECT * FROM shopease_inventory.inventory;
SELECT * FROM shopease_delivery.deliveries;
SELECT * FROM shopease_delivery.delivery_history;
