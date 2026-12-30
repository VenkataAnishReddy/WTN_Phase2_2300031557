package com.wtn.resilience.service;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@Service
public class CourseIntegrationService {
    private final RestTemplate restTemplate;
    public CourseIntegrationService(RestTemplate restTemplate) { this.restTemplate = restTemplate; }

    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "courseFallback")
    public Map<String, Object> fetchCourseDetails(Long courseId) {
        @SuppressWarnings("unchecked")
        Map<String, Object> response = restTemplate.getForObject("http://localhost:8082/api/courses/" + courseId, Map.class);
        return Map.of("source", "LIVE_COURSE_SERVICE", "data", response != null ? response : Map.of());
    }

    public Map<String, Object> courseFallback(Long courseId, Throwable ex) {
        return Map.of("source", "FALLBACK_RESPONSE", "courseId", courseId,
                "message", "Course Service is currently unavailable. Please try again later.",
                "reason", ex.getMessage() != null ? ex.getMessage() : "Service Down");
    }
}