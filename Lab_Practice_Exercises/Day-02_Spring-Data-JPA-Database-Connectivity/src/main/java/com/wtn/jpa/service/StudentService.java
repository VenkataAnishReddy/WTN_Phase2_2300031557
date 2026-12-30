package com.wtn.jpa.service;

import com.wtn.jpa.entity.Student;
import com.wtn.jpa.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    private final StudentRepository repository;
    public StudentService(StudentRepository repository) { this.repository = repository; }
    public Student save(Student student) { return repository.save(student); }
    public List<Student> findAll() { return repository.findAll(); }
    public Optional<Student> findById(Long id) { return repository.findById(id); }
    public void deleteById(Long id) { repository.deleteById(id); }
    public List<Student> findByDepartment(String department) { return repository.findByDepartment(department); }
    public List<Student> findByStudentName(String studentName) { return repository.findByStudentName(studentName); }
    public List<Student> findByMarksGreaterThan(double marks) { return repository.findByMarksGreaterThan(marks); }
}