# Exercise 5 — Backend Mini Project Blueprint
Integrates **Day 01–Day 12**:
```mermaid
flowchart LR
    Client["Client / Postman"] --> GW["API Gateway (8080)"]
    GW --> SS["Student Service (8081)"]
    GW --> CS["Course Service (8082)"]
    GW --> MS["Marks Service (8083)"]
    SS -.-> Eureka["Eureka Server (8761)"]
    CS -.-> Eureka
    MS -.-> Eureka
    GW -.-> Eureka
    SS -->|Resilience4J + Feign| CS
    SS -->|Kafka: student-events| Kafka["Apache Kafka (9092)"]
    Kafka --> MS
```