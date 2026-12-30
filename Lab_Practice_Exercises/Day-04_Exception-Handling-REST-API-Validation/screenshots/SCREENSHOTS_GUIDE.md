# Screenshots Checklist — Day 04: Exception Handling and Validation
1. `01_student_not_found_404.png` — `GET /students/999`
2. `02_duplicate_student_409.png` — Duplicate email `POST /students`
3. `03_invalid_marks_400.png` — `PATCH /students/1/marks?marks=120`
4. `04_validation_errors_400.png` — `@Valid` errors for blank name, bad email, invalid marks