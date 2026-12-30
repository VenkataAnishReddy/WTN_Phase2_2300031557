# Monolithic Architecture & Module Dependencies

```mermaid
flowchart TB
    Client["Client (Browser / Postman)"] --> Mono["Single Spring Boot Monolith (Port 8080)"]
    subgraph Mono["Monolithic Deployment Unit"]
        Student["Student Module"]
        Course["Course Module"]
        Marks["Marks Module"]
        Dept["Department Module"]
        Student --> Dept
        Course --> Dept
        Marks --> Student
        Marks --> Course
    end
    Mono --> DB[("Single Shared Database")]
```

## Module Dependencies
- **Student Module** → **Department Module** (`departmentId`)
- **Course Module** → **Department Module** (`departmentId`)
- **Marks Module** → **Student Module** (`studentId`) + **Course Module** (`courseId`)
- **Department Module** → none

## Monolithic vs Microservices Comparison
| Aspect | Monolithic | Microservices |
| :--- | :--- | :--- |
| Deployment | Single JAR/WAR | Independently deployed services |
| Database | Shared database | Database per service |
| Scaling | Scale entire app | Scale individual services |
| Fault Isolation | Failure can affect whole app | Isolated with circuit breakers |
| Complexity | Lower initial overhead | Higher distributed systems complexity |