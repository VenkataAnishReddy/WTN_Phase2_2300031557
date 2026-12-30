package com.wtn.studentservice.controller;
import com.wtn.studentservice.model.Student;
import com.wtn.studentservice.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }

    @GetMapping public List<Student> getAll() { return service.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<Student> getById(@PathVariable Long id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public ResponseEntity<Student> create(@RequestBody Student item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(item));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id); return ResponseEntity.noContent().build();
    }
}