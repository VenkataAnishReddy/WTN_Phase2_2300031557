package com.wtn.validation.service;

import com.wtn.validation.exception.*;
import com.wtn.validation.model.Student;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class StudentService {
    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(1);

    public StudentService() {
        long id = seq.getAndIncrement();
        store.put(id, new Student(id, "Anish Kumar", "CSE", "anish@example.com", 90.0));
    }
    public List<Student> getAll() { return new ArrayList<>(store.values()); }
    public Student getById(Long id) {
        Student s = store.get(id);
        if (s == null) throw new StudentNotFoundException("Student with ID " + id + " not found");
        return s;
    }
    public Student create(Student s) {
        if (s.getMarks() != null && (s.getMarks() < 0 || s.getMarks() > 100))
            throw new InvalidMarksException("Marks must be between 0 and 100");
        boolean exists = store.values().stream().anyMatch(x -> x.getEmail().equalsIgnoreCase(s.getEmail()));
        if (exists) throw new DuplicateStudentException("Student with email " + s.getEmail() + " already exists");
        long id = seq.getAndIncrement();
        s.setStudentId(id);
        store.put(id, s);
        return s;
    }
    public Student updateMarks(Long id, double marks) {
        Student s = getById(id);
        if (marks < 0 || marks > 100) throw new InvalidMarksException("Marks " + marks + " must be between 0 and 100");
        s.setMarks(marks);
        return s;
    }
}