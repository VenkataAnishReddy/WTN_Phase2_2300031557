package com.wtn.resilience.controller;
import com.wtn.resilience.service.CourseIntegrationService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentCourseController {
    private final CourseIntegrationService service;
    public StudentCourseController(CourseIntegrationService service) { this.service = service; }
    @GetMapping("/{studentId}/course/{courseId}")
    public Map<String, Object> getStudentWithCourse(@PathVariable Long studentId, @PathVariable Long courseId) {
        return Map.of("studentId", studentId, "courseInfo", service.fetchCourseDetails(courseId));
    }
}