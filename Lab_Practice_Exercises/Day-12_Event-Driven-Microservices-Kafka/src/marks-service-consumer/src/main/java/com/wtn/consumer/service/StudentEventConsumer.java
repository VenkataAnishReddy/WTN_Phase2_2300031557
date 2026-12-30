package com.wtn.consumer.service;
import com.wtn.consumer.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class StudentEventConsumer {
    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final List<StudentRegisteredEvent> received = new CopyOnWriteArrayList<>();

    @KafkaListener(topics = "student-events", groupId = "marks-service-group")
    public void consume(StudentRegisteredEvent event) {
        log.info("Marks Service received event: id={}, name={}, dept={}", event.getStudentId(), event.getStudentName(), event.getDepartment());
        received.add(event);
    }
    public List<StudentRegisteredEvent> getReceived() { return received; }
}