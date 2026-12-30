package com.wtn.studentservice.service;
import com.wtn.studentservice.model.Student;
import com.wtn.studentservice.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class StudentService {
    private final StudentRepository repo;
    public StudentService(StudentRepository repo) { this.repo = repo; }
    public List<Student> findAll() { return repo.findAll(); }
    public Optional<Student> findById(Long id) { return repo.findById(id); }
    public Student save(Student item) { return repo.save(item); }
    public void deleteById(Long id) { repo.deleteById(id); }
}