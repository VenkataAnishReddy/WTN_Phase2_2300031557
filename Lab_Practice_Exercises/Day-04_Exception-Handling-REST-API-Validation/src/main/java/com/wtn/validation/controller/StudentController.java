package com.wtn.validation.controller;

import com.wtn.validation.model.Student;
import com.wtn.validation.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }

    @GetMapping public List<Student> getAll() { return service.getAll(); }
    @GetMapping("/{id}") public Student getById(@PathVariable Long id) { return service.getById(id); }
    @PostMapping public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(student));
    }
    @PatchMapping("/{id}/marks") public Student updateMarks(@PathVariable Long id, @RequestParam double marks) {
        return service.updateMarks(id, marks);
    }
}