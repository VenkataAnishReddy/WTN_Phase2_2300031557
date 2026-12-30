package com.wtn.monolith.marks;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/marks")
public class MarksController {
    private final Map<Long, Marks> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(1);

    @GetMapping public List<Marks> findAll() { return new ArrayList<>(store.values()); }
    @GetMapping("/{id}") public ResponseEntity<Marks> findById(@PathVariable Long id) {
        Marks item = store.get(id);
        return item != null ? ResponseEntity.ok(item) : ResponseEntity.notFound().build();
    }
    @PostMapping public ResponseEntity<Marks> create(@RequestBody Marks item) {
        long id = seq.getAndIncrement(); item.setId(id); store.put(id, item);
        return ResponseEntity.status(HttpStatus.CREATED).body(item);
    }
}