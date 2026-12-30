package com.wtn.marksservice.repository;
import com.wtn.marksservice.model.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
public interface MarksRepository extends JpaRepository<Marks, Long> {}