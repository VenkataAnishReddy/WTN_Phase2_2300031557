package com.wtn.monolith.course;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final Map<Long, Course> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(1);

    @GetMapping public List<Course> findAll() { return new ArrayList<>(store.values()); }
    @GetMapping("/{id}") public ResponseEntity<Course> findById(@PathVariable Long id) {
        Course item = store.get(id);
        return item != null ? ResponseEntity.ok(item) : ResponseEntity.notFound().build();
    }
    @PostMapping public ResponseEntity<Course> create(@RequestBody Course item) {
        long id = seq.getAndIncrement(); item.setId(id); store.put(id, item);
        return ResponseEntity.status(HttpStatus.CREATED).body(item);
    }
}