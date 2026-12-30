# ShopEase Database Folder (MySQL Workbench)

This folder contains the standalone SQL scripts for your local **MySQL80** server (`root@localhost:3306`).

## Files
- **`shopease_database.sql`** — Creates all **7 microservice databases**, all **tables** matching the Spring Data JPA entities, **5 categories**, **12 products**, **2 sample reviews**, and **12 inventory records**.
- **`verify_database.sql`** — Handy `SELECT` queries to inspect users, products, carts, orders, payments, inventory, and deliveries in MySQL Workbench.

## How to Run in MySQL Workbench
1. Open **MySQL Workbench** and click **Local instance MySQL80** (`root` / `localhost:3306`).
2. Go to **File → Open SQL Script...** and select **`database/shopease_database.sql`**.
3. Click the **Execute (⚡ lightning bolt)** icon.
4. Click the **Refresh** button in the **Schemas** panel on the left — you will see:
   - `shopease_auth`
   - `shopease_product`
   - `shopease_cart`
   - `shopease_order`
   - `shopease_payment`
   - `shopease_inventory`
   - `shopease_delivery`

> **Note:** Default login accounts (`admin@shopease.com` / `admin123` and `customer@shopease.com` / `customer123`) are automatically inserted with secure BCrypt password hashes the first time `auth-service` starts.
