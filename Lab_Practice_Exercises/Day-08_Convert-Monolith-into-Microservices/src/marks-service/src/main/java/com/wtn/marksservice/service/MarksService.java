package com.wtn.marksservice.service;
import com.wtn.marksservice.model.Marks;
import com.wtn.marksservice.repository.MarksRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class MarksService {
    private final MarksRepository repo;
    public MarksService(MarksRepository repo) { this.repo = repo; }
    public List<Marks> findAll() { return repo.findAll(); }
    public Optional<Marks> findById(Long id) { return repo.findById(id); }
    public Marks save(Marks item) { return repo.save(item); }
    public void deleteById(Long id) { repo.deleteById(id); }
}