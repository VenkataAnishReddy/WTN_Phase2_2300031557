package com.wtn.testing.service;

import com.wtn.testing.exception.StudentNotFoundException;
import com.wtn.testing.model.Student;
import com.wtn.testing.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
    @Mock private StudentRepository studentRepository;
    @InjectMocks private StudentService studentService;

    @Test void testCreateStudent() {
        Student input = new Student(null, "Anish", "CSE", "anish@example.com", 92.0);
        when(studentRepository.save(input)).thenReturn(new Student(1L, "Anish", "CSE", "anish@example.com", 92.0));
        Student result = studentService.createStudent(input);
        assertNotNull(result.getStudentId());
        verify(studentRepository, times(1)).save(input);
    }

    @Test void testGetStudentById_Found() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(new Student(1L, "Priya", "ECE", "priya@example.com", 88.5)));
        assertEquals("Priya", studentService.getStudentById(1L).getStudentName());
        verify(studentRepository).findById(1L);
    }

    @Test void testGetStudentById_NotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(99L));
        verify(studentRepository).findById(99L);
    }

    @Test void testDeleteStudent_Success() {
        when(studentRepository.existsById(1L)).thenReturn(true);
        doNothing().when(studentRepository).deleteById(1L);
        assertDoesNotThrow(() -> studentService.deleteStudent(1L));
        verify(studentRepository).deleteById(1L);
    }
}