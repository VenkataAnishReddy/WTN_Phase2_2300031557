import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface StudentDto {
  studentId?: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/students';

  getAll(): Observable<StudentDto[]> {
    return this.http.get<StudentDto[]>(this.baseUrl);
  }
  getById(id: number): Observable<StudentDto> {
    return this.http.get<StudentDto>(`${this.baseUrl}/${id}`);
  }
  create(student: StudentDto): Observable<StudentDto> {
    return this.http.post<StudentDto>(this.baseUrl, student);
  }
}