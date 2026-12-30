CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    department VARCHAR(50),
    email VARCHAR(120) UNIQUE,
    marks DOUBLE
);

INSERT INTO students (student_name, department, email, marks) VALUES
    ('Anish Kumar', 'CSE', 'anish@example.com', 91.5),
    ('Priya Sharma', 'ECE', 'priya@example.com', 84.0),
    ('Rahul Verma', 'CSE', 'rahul@example.com', 76.5),
    ('Sneha Patel', 'IT', 'sneha@example.com', 94.0);

SELECT * FROM students;
SELECT * FROM students WHERE department = 'CSE';
SELECT * FROM students WHERE student_name = 'Priya Sharma';
SELECT * FROM students WHERE marks > 85;