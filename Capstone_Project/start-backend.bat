@echo off
title ShopEase Backend Launcher (No Docker)
echo ============================================================
echo   Starting ShopEase Microservices (Conflict-Free Ports)
echo ============================================================
echo.

REM Configured for your Local instance MySQL80
if "%MYSQL_USER%"=="" set MYSQL_USER=root
if "%MYSQL_PASSWORD%"=="" set MYSQL_PASSWORD=Anish@31557

REM Optional: Change to true ONLY if local Apache Kafka is running on localhost:9092
if "%KAFKA_ENABLED%"=="" set KAFKA_ENABLED=false

echo MySQL User    : %MYSQL_USER%
echo Kafka Enabled : %KAFKA_ENABLED%
echo.

echo [1/3] Starting Eureka Server (port 9161)...
start "Eureka Server :9161" cmd /k "cd /d %~dp0backend\eureka-server && mvn spring-boot:run"
echo Waiting 15 seconds for Eureka to boot...
timeout /t 15 /nobreak >nul

echo [2/3] Starting API Gateway (port 9100)...
start "API Gateway :9100" cmd /k "cd /d %~dp0backend\api-gateway && mvn spring-boot:run"
echo Waiting 10 seconds for API Gateway to boot...
timeout /t 10 /nobreak >nul

echo [3/3] Starting 7 Domain Microservices (ports 9101-9107)...
start "AuthService :9101" cmd /k "cd /d %~dp0backend\auth-service && mvn spring-boot:run"
start "ProductService :9102" cmd /k "cd /d %~dp0backend\product-service && mvn spring-boot:run"
start "CartService :9103" cmd /k "cd /d %~dp0backend\cart-service && mvn spring-boot:run"
start "OrderService :9104" cmd /k "cd /d %~dp0backend\order-service && mvn spring-boot:run"
start "PaymentService :9105" cmd /k "cd /d %~dp0backend\payment-service && mvn spring-boot:run"
start "InventoryService :9106" cmd /k "cd /d %~dp0backend\inventory-service && mvn spring-boot:run"
start "DeliveryService :9107" cmd /k "cd /d %~dp0backend\delivery-service && mvn spring-boot:run"

echo.
echo All services are launching in separate windows!
echo Check Eureka Dashboard in ~30 seconds: http://localhost:9161
echo.
pause
