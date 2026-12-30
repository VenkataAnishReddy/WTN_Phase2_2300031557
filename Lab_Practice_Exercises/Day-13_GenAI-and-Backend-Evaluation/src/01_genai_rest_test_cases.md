# Exercise 1 — GenAI-Generated REST API Test Cases
| ID | Scenario | Request | Expected Status | Validation |
| :--- | :--- | :--- | :---: | :--- |
| TC01 | List students | `GET /students` | `200 OK` | Returns JSON array |
| TC02 | Create valid student | `POST /students` | `201 Created` | Returns generated `studentId` |
| TC03 | Empty student name | `POST /students` `studentName: ""` | `400 Bad Request` | Validation error |
| TC04 | Invalid email | `POST /students` `email: "bad"` | `400 Bad Request` | Validation error |
| TC05 | Marks > 100 | `POST /students` `marks: 105` | `400 Bad Request` | Range 0–100 error |
| TC06 | Duplicate email | `POST /students` existing email | `409 Conflict` | `DuplicateStudentException` |
| TC07 | Missing ID | `GET /students/999` | `404 Not Found` | `StudentNotFoundException` |
| TC08 | Delete student | `DELETE /students/1` | `204 No Content` | Subsequent GET returns 404 |