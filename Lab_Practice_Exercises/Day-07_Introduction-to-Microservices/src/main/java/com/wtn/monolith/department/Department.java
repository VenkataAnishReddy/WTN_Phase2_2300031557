package com.wtn.monolith.department;
public class Department {
    private Long id; private String name; private String headOfDepartment;
    public Department() {}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getHeadOfDepartment() { return headOfDepartment; } public void setHeadOfDepartment(String h) { this.headOfDepartment = h; }
}