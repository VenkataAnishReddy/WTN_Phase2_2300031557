package com.wtn.producer.event;
public class StudentRegisteredEvent {
    private Long studentId; private String studentName; private String department; private String email;
    public StudentRegisteredEvent() {}
    public Long getStudentId(){return studentId;} public void setStudentId(Long v){studentId=v;}
    public String getStudentName(){return studentName;} public void setStudentName(String v){studentName=v;}
    public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
    public String getEmail(){return email;} public void setEmail(String v){email=v;}
}