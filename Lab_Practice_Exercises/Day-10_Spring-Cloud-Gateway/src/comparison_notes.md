# Direct Service Access vs API Gateway Access
| Criteria | Direct Access (`:8081/:8082/:8083`) | API Gateway (`:8080`) |
| :--- | :--- | :--- |
| Entry Point | Multiple ports | Single unified endpoint |
| Discovery | Hardcoded host/port | `lb://SERVICE-NAME` via Eureka |
| Cross-Cutting | Duplicated per service | Centralized logging, auth, rate limiting |