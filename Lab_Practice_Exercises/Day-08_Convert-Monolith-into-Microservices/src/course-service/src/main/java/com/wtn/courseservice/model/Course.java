package com.wtn.courseservice.model;
import jakarta.persistence.*;

@Entity
@Table(name = "courses")
public class Course {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String courseCode;
    private String title;
    private int credits;
    public Course() {}
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getCourseCode(){return courseCode;} public void setCourseCode(String v){courseCode=v;}
    public String getTitle(){return title;} public void setTitle(String v){title=v;}
    public int getCredits(){return credits;} public void setCredits(int v){credits=v;}
}