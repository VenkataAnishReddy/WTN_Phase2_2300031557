package com.wtn.producer.service;
import com.wtn.producer.config.KafkaTopicConfig;
import com.wtn.producer.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {
    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);
    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;
    public StudentEventProducer(KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate) { this.kafkaTemplate = kafkaTemplate; }
    public void publish(StudentRegisteredEvent event) {
        log.info("Publishing student event ID={} to {}", event.getStudentId(), KafkaTopicConfig.STUDENT_EVENTS_TOPIC);
        kafkaTemplate.send(KafkaTopicConfig.STUDENT_EVENTS_TOPIC, String.valueOf(event.getStudentId()), event);
    }
}