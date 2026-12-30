package com.wtn.producer.controller;
import com.wtn.producer.event.StudentRegisteredEvent;
import com.wtn.producer.service.StudentEventProducer;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentRegistrationController {
    private final StudentEventProducer producer;
    public StudentRegistrationController(StudentEventProducer producer) { this.producer = producer; }
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody StudentRegisteredEvent event) {
        producer.publish(event);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(Map.of("status", "EVENT_PUBLISHED", "topic", "student-events", "student", event));
    }
}