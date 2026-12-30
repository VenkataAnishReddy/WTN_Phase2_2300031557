package com.wtn.openapi.controller;

import com.wtn.openapi.model.Student;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/students")
@Tag(name = "Students", description = "Student Management CRUD APIs")
public class StudentController {
    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(1);

    public StudentController() {
        long id = seq.getAndIncrement();
        store.put(id, new Student(id, "Anish Kumar", "CSE", "anish@example.com", 91.5));
    }

    @Operation(summary = "List all students")
    @ApiResponse(responseCode = "200", description = "List retrieved")
    @GetMapping public List<Student> getAll() { return new ArrayList<>(store.values()); }

    @Operation(summary = "Get student by ID")
    @ApiResponses({ @ApiResponse(responseCode = "200", description = "Found"), @ApiResponse(responseCode = "404", description = "Not found") })
    @GetMapping("/{id}") public ResponseEntity<Student> getById(@Parameter(description = "Student ID", example = "1") @PathVariable Long id) {
        Student s = store.get(id); return s != null ? ResponseEntity.ok(s) : ResponseEntity.notFound().build();
    }

    @Operation(summary = "Create a student")
    @ApiResponse(responseCode = "201", description = "Created")
    @PostMapping public ResponseEntity<Student> create(@RequestBody Student s) {
        long id = seq.getAndIncrement(); s.setStudentId(id); store.put(id, s);
        return ResponseEntity.status(HttpStatus.CREATED).body(s);
    }

    @Operation(summary = "Update a student")
    @ApiResponses({ @ApiResponse(responseCode = "200", description = "Updated"), @ApiResponse(responseCode = "404", description = "Not found") })
    @PutMapping("/{id}") public ResponseEntity<Student> update(@PathVariable Long id, @RequestBody Student s) {
        if (!store.containsKey(id)) return ResponseEntity.notFound().build();
        s.setStudentId(id); store.put(id, s); return ResponseEntity.ok(s);
    }

    @Operation(summary = "Delete a student")
    @ApiResponses({ @ApiResponse(responseCode = "204", description = "Deleted"), @ApiResponse(responseCode = "404", description = "Not found") })
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        return store.remove(id) != null ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}