package com.wtn.marksservice.controller;
import com.wtn.marksservice.model.Marks;
import com.wtn.marksservice.service.MarksService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {
    private final MarksService service;
    public MarksController(MarksService service) { this.service = service; }

    @GetMapping public List<Marks> getAll() { return service.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<Marks> getById(@PathVariable Long id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public ResponseEntity<Marks> create(@RequestBody Marks item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(item));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id); return ResponseEntity.noContent().build();
    }
}