package com.wtn.monolith.department;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {
    private final Map<Long, Department> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(1);

    @GetMapping public List<Department> findAll() { return new ArrayList<>(store.values()); }
    @GetMapping("/{id}") public ResponseEntity<Department> findById(@PathVariable Long id) {
        Department item = store.get(id);
        return item != null ? ResponseEntity.ok(item) : ResponseEntity.notFound().build();
    }
    @PostMapping public ResponseEntity<Department> create(@RequestBody Department item) {
        long id = seq.getAndIncrement(); item.setId(id); store.put(id, item);
        return ResponseEntity.status(HttpStatus.CREATED).body(item);
    }
}