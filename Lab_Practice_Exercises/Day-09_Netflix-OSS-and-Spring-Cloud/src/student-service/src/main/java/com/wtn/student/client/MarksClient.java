package com.wtn.student.client;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@FeignClient(name = "marks-service")
public interface MarksClient {
    @GetMapping("/api/marks/student/{studentId}") List<Map<String, Object>> getMarksByStudent(@PathVariable("studentId") Long studentId);
}