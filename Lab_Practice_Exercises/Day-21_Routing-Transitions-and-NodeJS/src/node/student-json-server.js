// Exercise 6: Node.js server returning student info as JSON
import http from 'node:http';

const students = [
  { studentId: 1, studentName: 'Anish Kumar', department: 'CSE', marks: 91.5 },
  { studentId: 2, studentName: 'Priya Sharma', department: 'ECE', marks: 87.0 },
  { studentId: 3, studentName: 'Rahul Verma', department: 'IT', marks: 79.0 },
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.url === '/api/students' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(students, null, 2));
    return;
  }
  const match = req.url.match(/^\/api\/students\/(\d+)$/);
  if (match && req.method === 'GET') {
    const found = students.find((s) => s.studentId === Number(match[1]));
    res.writeHead(found ? 200 : 404);
    res.end(JSON.stringify(found || { error: 'Student not found' }, null, 2));
    return;
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(3002, () => {
  console.log('Student JSON server running at http://localhost:3002/api/students');
});