import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'Anish Kumar', department: 'CSE', marks: 91 },
    { id: 2, name: 'Priya Sharma', department: 'ECE', marks: 87 },
  ];
  private nextId = 3;

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.id === id);
  }

  addStudent(data: Omit<Student, 'id'>): Student {
    const created: Student = { id: this.nextId++, ...data };
    this.students.push(created);
    return created;
  }

  updateStudent(id: number, data: Partial<Omit<Student, 'id'>>): Student | undefined {
    const target = this.getStudentById(id);
    if (target) Object.assign(target, data);
    return target;
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter((s) => s.id !== id);
  }
}