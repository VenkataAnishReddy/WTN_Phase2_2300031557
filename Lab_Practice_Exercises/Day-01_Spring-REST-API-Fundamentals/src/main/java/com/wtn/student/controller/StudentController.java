package com.wtn.student.controller;

import com.wtn.student.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/students")
public class StudentController {

    private final Map<Long, Student> studentStore = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public StudentController() {
        long id1 = idGenerator.getAndIncrement();
        long id2 = idGenerator.getAndIncrement();
        studentStore.put(id1, new Student(id1, "Anish Kumar", "CSE", "anish@example.com", 91.5));
        studentStore.put(id2, new Student(id2, "Priya Sharma", "ECE", "priya@example.com", 87.0));
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(new ArrayList<>(studentStore.values()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        Student student = studentStore.get(id);
        return student != null ? ResponseEntity.ok(student) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        long newId = student.getStudentId() != null ? student.getStudentId() : idGenerator.getAndIncrement();
        student.setStudentId(newId);
        studentStore.put(newId, student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        if (!studentStore.containsKey(id)) return ResponseEntity.notFound().build();
        updated.setStudentId(id);
        studentStore.put(id, updated);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        return studentStore.remove(id) != null ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}