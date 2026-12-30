package com.wtn.student.client;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.*;
@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/api/courses") List<Map<String, Object>> getAllCourses();
}