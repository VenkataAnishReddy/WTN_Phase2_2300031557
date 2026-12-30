package com.wtn.consumer.controller;
import com.wtn.consumer.event.StudentRegisteredEvent;
import com.wtn.consumer.service.StudentEventConsumer;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/marks/events")
public class MarksEventsController {
    private final StudentEventConsumer consumer;
    public MarksEventsController(StudentEventConsumer consumer) { this.consumer = consumer; }
    @GetMapping public List<StudentRegisteredEvent> list() { return consumer.getReceived(); }
}