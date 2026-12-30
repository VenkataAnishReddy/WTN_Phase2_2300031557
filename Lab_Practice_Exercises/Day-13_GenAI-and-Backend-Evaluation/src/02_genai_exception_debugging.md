# Exercise 2 — Spring Boot Exception Explanation & Debugging
Exception: `NoSuchBeanDefinitionException: No qualifying bean of type 'StudentRepository' available`

## Root Causes & Steps
1. Verify `StudentRepository` extends `JpaRepository<Student, Long>`.
2. Confirm package sits under `@SpringBootApplication` component-scan root.
3. Verify `spring-boot-starter-data-jpa` is declared in `pom.xml`.
4. Run `mvn clean compile` to remove stale bytecode.