-- Exercise 3: GenAI-Generated SQL Queries & Verification
SELECT student_id, student_name, department, marks FROM students ORDER BY marks DESC LIMIT 5;
SELECT department, COUNT(*) AS total_students, ROUND(AVG(marks), 2) AS avg_marks FROM students GROUP BY department;
SELECT student_name, department, marks FROM students WHERE marks > (SELECT AVG(marks) FROM students);
SELECT email, COUNT(*) AS occurrences FROM students GROUP BY email HAVING COUNT(*) > 1;