package com.wtn.courseservice.service;
import com.wtn.courseservice.model.Course;
import com.wtn.courseservice.repository.CourseRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class CourseService {
    private final CourseRepository repo;
    public CourseService(CourseRepository repo) { this.repo = repo; }
    public List<Course> findAll() { return repo.findAll(); }
    public Optional<Course> findById(Long id) { return repo.findById(id); }
    public Course save(Course item) { return repo.save(item); }
    public void deleteById(Long id) { repo.deleteById(id); }
}