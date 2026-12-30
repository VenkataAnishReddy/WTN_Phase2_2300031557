package com.wtn.studentservice.model;
import jakarta.persistence.*;

@Entity
@Table(name = "students")
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String studentName;
    private String department;
    private String email;
    public Student() {}
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getStudentName(){return studentName;} public void setStudentName(String v){studentName=v;}
    public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
    public String getEmail(){return email;} public void setEmail(String v){email=v;}
}