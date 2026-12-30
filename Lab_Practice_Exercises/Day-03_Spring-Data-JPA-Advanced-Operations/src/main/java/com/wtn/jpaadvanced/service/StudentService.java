package com.wtn.jpaadvanced.service;

import com.wtn.jpaadvanced.entity.Student;
import com.wtn.jpaadvanced.repository.StudentRepository;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class StudentService {
    private final StudentRepository repo;
    public StudentService(StudentRepository repo) { this.repo = repo; }

    public Page<Student> getStudentsPaged(int page, int size, String sortBy, String direction) {
        Sort sort = "desc".equalsIgnoreCase(direction) ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        return repo.findAll(PageRequest.of(page, size, sort));
    }
    public List<Student> sortByName() { return repo.findAll(Sort.by("studentName").ascending()); }
    public List<Student> sortByMarksDesc() { return repo.findAll(Sort.by("marks").descending()); }
    public Page<Student> getByDepartment(String dept, int page, int size) {
        return repo.findByDepartmentNameIgnoreCase(dept, PageRequest.of(page, size));
    }
    public List<Student> getByMarksRange(double min, double max) { return repo.findStudentsInMarksRange(min, max); }
    public List<Student> getByCourseCode(String code) { return repo.findStudentsByCourseCode(code); }
    public Map<String, Double> getDepartmentAverages() {
        Map<String, Double> out = new LinkedHashMap<>();
        for (Object[] row : repo.findAverageMarksByDepartment()) out.put((String) row[0], (Double) row[1]);
        return out;
    }
}