package com.wtn.jpa.controller;

import com.wtn.jpa.entity.Student;
import com.wtn.jpa.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(student));
    }
    @GetMapping
    public List<Student> getAll() { return service.findAll(); }
    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/department/{department}")
    public List<Student> byDepartment(@PathVariable String department) { return service.findByDepartment(department); }
    @GetMapping("/name/{name}")
    public List<Student> byName(@PathVariable String name) { return service.findByStudentName(name); }
    @GetMapping("/marks/above/{marks}")
    public List<Student> marksGreaterThan(@PathVariable double marks) { return service.findByMarksGreaterThan(marks); }
}