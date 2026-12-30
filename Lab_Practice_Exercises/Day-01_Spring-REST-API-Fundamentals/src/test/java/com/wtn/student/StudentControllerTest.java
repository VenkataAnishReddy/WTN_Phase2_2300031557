package com.wtn.student;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldListCreateAndDeleteStudents() throws Exception {
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].studentName").exists());

        String body = """
                {"studentId": 10, "studentName": "Kiran", "department": "ME", "email": "kiran@example.com", "marks": 79.5}
                """;

        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(10));

        mockMvc.perform(get("/students/10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Kiran"));

        mockMvc.perform(delete("/students/10"))
                .andExpect(status().isNoContent());
    }
}