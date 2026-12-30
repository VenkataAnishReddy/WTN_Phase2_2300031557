package com.wtn.monolith.student;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(1);

    @GetMapping public List<Student> findAll() { return new ArrayList<>(store.values()); }
    @GetMapping("/{id}") public ResponseEntity<Student> findById(@PathVariable Long id) {
        Student item = store.get(id);
        return item != null ? ResponseEntity.ok(item) : ResponseEntity.notFound().build();
    }
    @PostMapping public ResponseEntity<Student> create(@RequestBody Student item) {
        long id = seq.getAndIncrement(); item.setId(id); store.put(id, item);
        return ResponseEntity.status(HttpStatus.CREATED).body(item);
    }
}