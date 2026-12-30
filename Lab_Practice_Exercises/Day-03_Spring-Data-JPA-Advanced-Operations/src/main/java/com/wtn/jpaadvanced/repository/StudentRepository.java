package com.wtn.jpaadvanced.repository;

import com.wtn.jpaadvanced.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Page<Student> findByDepartmentNameIgnoreCase(String departmentName, Pageable pageable);

    @Query("SELECT s FROM Student s WHERE s.marks BETWEEN :minMarks AND :maxMarks ORDER BY s.marks DESC")
    List<Student> findStudentsInMarksRange(@Param("minMarks") double minMarks, @Param("maxMarks") double maxMarks);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE c.courseCode = :code")
    List<Student> findStudentsByCourseCode(@Param("code") String courseCode);

    @Query("SELECT s.department.name, AVG(s.marks) FROM Student s GROUP BY s.department.name")
    List<Object[]> findAverageMarksByDepartment();
}