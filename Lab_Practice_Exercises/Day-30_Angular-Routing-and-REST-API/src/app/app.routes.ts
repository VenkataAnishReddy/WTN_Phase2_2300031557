import { Routes } from '@angular/router';
import { AddStudentPageComponent, HomePageComponent, StudentDetailPageComponent, StudentsPageComponent } from './pages';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent },
  { path: 'students', component: StudentsPageComponent },
  { path: 'students/:id', component: StudentDetailPageComponent },
  { path: 'add-student', component: AddStudentPageComponent },
];