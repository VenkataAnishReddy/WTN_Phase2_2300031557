package com.wtn.monolith.course;
public class Course {
    private Long id; private String code; private String title; private Long departmentId;
    public Course() {}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public String getCode() { return code; } public void setCode(String code) { this.code = code; }
    public String getTitle() { return title; } public void setTitle(String title) { this.title = title; }
    public Long getDepartmentId() { return departmentId; } public void setDepartmentId(Long d) { this.departmentId = d; }
}