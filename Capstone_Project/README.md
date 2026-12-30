# ShopEase — Online Shopping & E-Commerce Platform

**Capstone Project 7** — A clean, beginner-friendly full-stack e-commerce platform built with **React JS** and **Spring Boot Microservices**.

---

## Problem Statement
Develop an e-commerce application that enables customers to browse products, add products to a shopping cart, place orders, make payments, and track deliveries.

### Case Study Scenario
> A customer purchases **three products**, completes the **payment**, and **tracks the order through different delivery stages** (`ORDER_PLACED → CONFIRMED → PACKED → SHIPPED → OUT_FOR_DELIVERY → DELIVERED`).

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, React Router, Axios, Lucide Icons, Modern Responsive CSS |
| **Backend** | Java 21, Spring Boot 3.3.5, Spring Cloud 2023.0.3 |
| **Service Discovery** | Spring Cloud Netflix Eureka |
| **API Gateway** | Spring Cloud Gateway (Routing + JWT Validation + CORS) |
| **Security** | Spring Security, JWT (`jjwt`), BCrypt Password Hashing, RBAC (`ROLE_CUSTOMER`, `ROLE_ADMIN`) |
| **Database** | MySQL 8 (Spring Data JPA / Hibernate, separate DB per service) |
| **Messaging** | Apache Kafka (`order-placed`, `payment-completed`, `delivery-updated`) |
| **API Docs** | Swagger / OpenAPI (`springdoc-openapi`) |
| **Testing** | JUnit 5 & Mockito |

---

## Functional Modules
1. **Customer Registration and Login** (`AuthService`)
2. **Product and Category Management** (`ProductService`)
3. **Product Search and Filtering** (`ProductService`)
4. **Shopping Cart Management** (`CartService`)
5. **Wishlist Management** (`ProductService`)
6. **Order Placement & History** (`OrderService`)
7. **Payment Processing** (`PaymentService`)
8. **Inventory Management** (`InventoryService`)
9. **Order Tracking and Reviews** (`DeliveryService` & `ProductService`)

---

## Architecture Overview

```mermaid
flowchart LR
    UI["React JS Frontend\n(localhost:5175)"] --> GW["API Gateway\n(localhost:9100)\nJWT Filter + CORS"]
    GW --> EUREKA["Eureka Server\n(localhost:9161)"]
    GW --> AUTH["AuthService :9101"]
    GW --> PROD["ProductService :9102"]
    GW --> CART["CartService :9103"]
    GW --> ORD["OrderService :9104"]
    GW --> PAY["PaymentService :9105"]
    GW --> INV["InventoryService :9106"]
    GW --> DEL["DeliveryService :9107"]

    ORD -- "order-placed" --> K["Apache Kafka :9092"]
    K -- "order-placed" --> INV
    PAY -- "payment-completed" --> K
    K -- "payment-completed" --> ORD
    K -- "payment-completed" --> DEL
    DEL -- "delivery-updated" --> K
    K -- "delivery-updated" --> ORD
```

---

## Project Structure

```
capstone_project_WTN/
├── start-backend.bat            # One-click Windows launcher for all 9 backend services
├── start-frontend.bat           # One-click Windows launcher for React frontend
├── stop-backend.bat             # Stops all backend service processes
├── database/
│   ├── shopease_database.sql    # All 7 MySQL databases, tables & sample seed data
│   ├── verify_database.sql      # Quick SELECT queries for MySQL Workbench
│   └── README.md                # MySQL Workbench setup guide
├── backend/
│   ├── pom.xml                  # Maven multi-module parent
│   ├── eureka-server/           # Port 9161
│   ├── api-gateway/             # Port 9100
│   ├── auth-service/            # Port 9101  (DB: shopease_auth)
│   ├── product-service/         # Port 9102  (DB: shopease_product)
│   ├── cart-service/            # Port 9103  (DB: shopease_cart)
│   ├── order-service/           # Port 9104  (DB: shopease_order)
│   ├── payment-service/         # Port 9105  (DB: shopease_payment)
│   ├── inventory-service/       # Port 9106  (DB: shopease_inventory)
│   └── delivery-service/        # Port 9107  (DB: shopease_delivery)
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── api/api.js
│       ├── context/StoreContext.jsx
│       ├── data/demoData.js
│       ├── components/          # Navbar, Footer, ProductCard, DeliveryTracker
│       └── pages/               # Home, Products, ProductDetail, Cart, Wishlist, Checkout, Orders, OrderTracking, Login, Register, AdminDashboard
└── README.md
```

---

## Default Login Credentials

| Role | Email | Password |
|---|---|---|
| **Customer** | `customer@shopease.com` | `customer123` |
| **Admin** | `admin@shopease.com` | `admin123` |

> Accounts, 5 categories, 12 products, sample reviews, and matching inventory stock are automatically seeded on startup!

---

## How to Run (No Docker Required)

### 1. Set Up Databases in MySQL Workbench
- Make sure **MySQL80** is running (`localhost:3306`, user `root`).
- Open **`database/shopease_database.sql`** in **MySQL Workbench** and click **Execute (⚡)** to create all 7 databases, tables, and sample catalog/inventory data.
- Credentials are pre-configured in [start-backend.bat](start-backend.bat) and each service's `application.properties` (and can be overridden with `MYSQL_USER` / `MYSQL_PASSWORD` environment variables).
- *(Tip: Use `database/verify_database.sql` in MySQL Workbench anytime to inspect your data.)*

### 2. Start All Backend Microservices (One Click)
Double-click **`start-backend.bat`** (or run `.\start-backend.bat` in PowerShell).
- Starts **Eureka Server** (`:9161`), **API Gateway** (`:9100`), and all **7 microservices** (`:9101`–`:9107`).
- Works **without Apache Kafka installed** using automatic direct REST fallback (`KAFKA_ENABLED=false` by default).
- When you install & start local Apache Kafka (`localhost:9092`), simply set `KAFKA_ENABLED=true` inside `start-backend.bat` to switch on full asynchronous Kafka event streaming!

To stop all backend services later, run **`stop-backend.bat`**.

### 3. Build & Run Unit Tests (Optional)
```powershell
mvn -f backend/pom.xml test
```

### 4. Start the React Frontend
Double-click **`start-frontend.bat`**, or run:
```powershell
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5175`** in your browser!

Useful URLs:
- **Eureka Dashboard:** `http://localhost:9161`
- **API Gateway:** `http://localhost:9100`
- **Swagger UI (per service):** `http://localhost:<port>/swagger-ui.html` (e.g., `9101`–`9107`)

> **Note:** If the backend services are running, the navbar badge shows **Live API** and all requests go through the Spring Cloud API Gateway. If you open the frontend without starting the backend yet, it automatically switches to **Demo Mode** so you can still preview the UI and test the full 3-product purchase → payment → multi-stage delivery tracking flow.

---

## Key REST API Endpoints (via API Gateway `:9100`)

| Service | Method & Path | Description |
|---|---|---|
| Auth | `POST /api/auth/register` | Register a new customer |
| Auth | `POST /api/auth/login` | Login & receive JWT token |
| Auth | `GET /api/auth/me` | Get logged-in user profile |
| Product | `GET /api/products?keyword=&categoryId=&maxPrice=&sort=` | Search & filter products |
| Product | `POST /api/products` | Create product *(Admin)* |
| Product | `GET /api/categories` | List categories |
| Product | `GET/POST /api/products/{id}/reviews` | View & submit product reviews |
| Wishlist | `GET/POST/DELETE /api/wishlist` | Manage customer wishlist |
| Cart | `GET /api/cart`, `POST /api/cart/items`, `PUT/DELETE /api/cart/items/{id}` | Manage shopping cart |
| Order | `POST /api/orders`, `GET /api/orders/my`, `GET /api/orders` | Place & view orders |
| Payment | `POST /api/payments`, `GET /api/payments/order/{orderId}` | Process & inspect payments |
| Inventory | `GET /api/inventory`, `PUT /api/inventory/{productId}` | View & update stock *(Admin)* |
| Delivery | `GET /api/delivery/order/{orderId}`, `PUT /api/delivery/order/{orderId}/stage` | Track & advance delivery stages |

---

## Kafka Event Topics
1. **`order-placed`** — Published by `OrderService` → Consumed by `InventoryService` (deducts stock).
2. **`payment-completed`** — Published by `PaymentService` → Consumed by `OrderService` (marks order `PAID`/`CONFIRMED`) and `DeliveryService` (initializes delivery tracker).
3. **`delivery-updated`** — Published by `DeliveryService` → Consumed by `OrderService` (syncs order status).
