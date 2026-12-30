package com.wtn.testing.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wtn.testing.exception.StudentNotFoundException;
import com.wtn.testing.model.Student;
import com.wtn.testing.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
class StudentControllerIntegrationTest {
    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @MockBean private StudentService studentService;

    @Test void shouldCreateStudent() throws Exception {
        Student s = new Student(1L, "Rahul", "IT", "rahul@example.com", 85.0);
        when(studentService.createStudent(any(Student.class))).thenReturn(s);
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(objectMapper.writeValueAsString(s)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Rahul"));
    }

    @Test void shouldGetAllStudents() throws Exception {
        when(studentService.getAllStudents()).thenReturn(List.of(new Student(1L, "Anish", "CSE", "anish@example.com", 90.0)));
        mockMvc.perform(get("/students")).andExpect(status().isOk()).andExpect(jsonPath("$[0].department").value("CSE"));
    }

    @Test void shouldReturn404WhenMissing() throws Exception {
        when(studentService.getStudentById(404L)).thenThrow(new StudentNotFoundException("Not found"));
        mockMvc.perform(get("/students/404")).andExpect(status().isNotFound());
    }
}