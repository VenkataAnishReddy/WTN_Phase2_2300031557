package com.wtn.monolith.marks;
public class Marks {
    private Long id; private Long studentId; private Long courseId; private double score;
    public Marks() {}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public Long getStudentId() { return studentId; } public void setStudentId(Long s) { this.studentId = s; }
    public Long getCourseId() { return courseId; } public void setCourseId(Long c) { this.courseId = c; }
    public double getScore() { return score; } public void setScore(double score) { this.score = score; }
}