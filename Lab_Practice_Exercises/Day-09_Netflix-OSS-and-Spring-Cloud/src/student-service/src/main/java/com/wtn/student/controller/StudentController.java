package com.wtn.student.controller;
import com.wtn.student.client.CourseClient;
import com.wtn.student.client.MarksClient;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final CourseClient courseClient;
    private final MarksClient marksClient;
    public StudentController(CourseClient courseClient, MarksClient marksClient) {
        this.courseClient = courseClient; this.marksClient = marksClient;
    }
    @GetMapping public List<Map<String, Object>> list() {
        return List.of(Map.of("studentId", 1, "studentName", "Anish Kumar", "department", "CSE"));
    }
    @GetMapping("/{id}/details") public Map<String, Object> details(@PathVariable Long id) {
        return Map.of("studentId", id, "courses", courseClient.getAllCourses(), "marks", marksClient.getMarksByStudent(id));
    }
}