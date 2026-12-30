INSERT INTO departments (id, name) VALUES (1, 'CSE'), (2, 'ECE'), (3, 'IT');
INSERT INTO courses (id, course_code, title) VALUES (1, 'CS101', 'Spring Boot'), (2, 'CS102', 'React JS'), (3, 'EC201', 'Embedded Systems');
INSERT INTO addresses (id, street, city, state, zip_code) VALUES
    (1, '12 MG Road', 'Bengaluru', 'KA', '560001'),
    (2, '45 Anna Salai', 'Chennai', 'TN', '600002'),
    (3, '78 Park Street', 'Kolkata', 'WB', '700016'),
    (4, '9 Banjara Hills', 'Hyderabad', 'TS', '500034');
INSERT INTO students (student_id, student_name, email, marks, address_id, department_id) VALUES
    (1, 'Anish Kumar', 'anish@example.com', 92.5, 1, 1),
    (2, 'Priya Sharma', 'priya@example.com', 86.0, 2, 2),
    (3, 'Rahul Verma', 'rahul@example.com', 78.5, 3, 1),
    (4, 'Sneha Patel', 'sneha@example.com', 95.0, 4, 3);
INSERT INTO student_courses (student_id, course_id) VALUES (1,1),(1,2),(2,3),(3,1),(4,1),(4,2);