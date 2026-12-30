package com.wtn.openapi.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Student entity")
public class Student {
    @Schema(description = "Unique student ID", example = "1")
    private Long studentId;
    @Schema(description = "Full student name", example = "Anish Kumar", requiredMode = Schema.RequiredMode.REQUIRED)
    private String studentName;
    @Schema(description = "Department", example = "CSE")
    private String department;
    @Schema(description = "Email address", example = "anish@example.com")
    private String email;
    @Schema(description = "Marks (0-100)", example = "91.5")
    private double marks;

    public Student() {}
    public Student(Long studentId, String studentName, String department, String email, double marks) {
        this.studentId = studentId; this.studentName = studentName; this.department = department;
        this.email = email; this.marks = marks;
    }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public double getMarks() { return marks; }
    public void setMarks(double marks) { this.marks = marks; }
}