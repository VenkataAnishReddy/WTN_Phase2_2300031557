package com.wtn.producer.config;
import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicConfig {
    public static final String STUDENT_EVENTS_TOPIC = "student-events";
    @Bean public NewTopic studentEventsTopic() {
        return TopicBuilder.name(STUDENT_EVENTS_TOPIC).partitions(1).replicas(1).build();
    }
}