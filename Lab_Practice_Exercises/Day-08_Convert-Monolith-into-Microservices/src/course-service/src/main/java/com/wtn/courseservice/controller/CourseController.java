package com.wtn.courseservice.controller;
import com.wtn.courseservice.model.Course;
import com.wtn.courseservice.service.CourseService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService service;
    public CourseController(CourseService service) { this.service = service; }

    @GetMapping public List<Course> getAll() { return service.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<Course> getById(@PathVariable Long id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public ResponseEntity<Course> create(@RequestBody Course item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(item));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id); return ResponseEntity.noContent().build();
    }
}