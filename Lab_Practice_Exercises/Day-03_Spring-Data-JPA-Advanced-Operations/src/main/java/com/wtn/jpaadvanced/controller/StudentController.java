package com.wtn.jpaadvanced.controller;

import com.wtn.jpaadvanced.entity.Student;
import com.wtn.jpaadvanced.service.StudentService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }

    @GetMapping("/paged")
    public Page<Student> getPaged(@RequestParam(defaultValue = "0") int page,
                                  @RequestParam(defaultValue = "3") int size,
                                  @RequestParam(defaultValue = "studentName") String sortBy,
                                  @RequestParam(defaultValue = "asc") String direction) {
        return service.getStudentsPaged(page, size, sortBy, direction);
    }
    @GetMapping("/sorted/name") public List<Student> sortedByName() { return service.sortByName(); }
    @GetMapping("/sorted/marks") public List<Student> sortedByMarks() { return service.sortByMarksDesc(); }
    @GetMapping("/department/{dept}")
    public Page<Student> byDepartment(@PathVariable String dept, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "5") int size) {
        return service.getByDepartment(dept, page, size);
    }
    @GetMapping("/jpql/marks-range") public List<Student> byMarksRange(@RequestParam double min, @RequestParam double max) { return service.getByMarksRange(min, max); }
    @GetMapping("/jpql/course/{code}") public List<Student> byCourse(@PathVariable String code) { return service.getByCourseCode(code); }
    @GetMapping("/jpql/department-averages") public Map<String, Double> averages() { return service.getDepartmentAverages(); }
}