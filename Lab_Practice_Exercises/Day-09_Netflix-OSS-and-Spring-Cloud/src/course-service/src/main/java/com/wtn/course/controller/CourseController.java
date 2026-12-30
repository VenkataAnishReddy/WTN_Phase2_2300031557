package com.wtn.course.controller;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
@RequestMapping("/api/courses")
public class CourseController {
    @GetMapping public List<Map<String, Object>> getAll() {
        return List.of(Map.of("courseId", 101, "code", "CS101", "title", "Spring Boot Microservices"));
    }
}