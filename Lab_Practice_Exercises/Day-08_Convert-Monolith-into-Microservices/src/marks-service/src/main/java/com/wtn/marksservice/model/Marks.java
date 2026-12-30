package com.wtn.marksservice.model;
import jakarta.persistence.*;

@Entity
@Table(name = "markss")
public class Marks {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long studentId;
    private Long courseId;
    private double score;
    public Marks() {}
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public Long getStudentId(){return studentId;} public void setStudentId(Long v){studentId=v;}
    public Long getCourseId(){return courseId;} public void setCourseId(Long v){courseId=v;}
    public double getScore(){return score;} public void setScore(double v){score=v;}
}