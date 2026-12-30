# Exercise 4 — GenAI Code Review of `StudentService`
1. Add null/domain validation before persistence.
2. Expose DTOs instead of raw JPA entities in controllers.
3. Annotate write methods with `@Transactional` and read methods with `@Transactional(readOnly = true)`.
4. Add SLF4J audit logging for mutations.
5. Expand JUnit + Mockito branch coverage.