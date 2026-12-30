package com.wtn.marks.controller;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
@RequestMapping("/api/marks")
public class MarksController {
    @GetMapping public List<Map<String, Object>> getAll() { return List.of(Map.of("studentId", 1, "courseId", 101, "score", 92.5)); }
    @GetMapping("/student/{studentId}") public List<Map<String, Object>> byStudent(@PathVariable Long studentId) {
        return List.of(Map.of("studentId", studentId, "courseId", 101, "score", 92.5));
    }
}