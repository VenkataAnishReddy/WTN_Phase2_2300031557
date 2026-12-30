// Exercise 4: Basic Node.js HTTP server
import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello from Node.js HTTP Server! Requested URL: ${req.url}\n`);
});

server.listen(3001, () => {
  console.log('Basic HTTP server running at http://localhost:3001');
});