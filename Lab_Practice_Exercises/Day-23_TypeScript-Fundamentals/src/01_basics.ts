// Exercise 2: Variables, data types, arrays, functions, loops, conditions
const courseName: string = 'Wipro TalentNext Full Stack';
const batchYear: number = 2026;
const isActive: boolean = true;
const marksList: number[] = [91, 76, 84, 59, 42, 35];

function evaluateGrade(marks: number): string {
  if (marks >= 90) return 'A+';
  if (marks >= 75) return 'A';
  if (marks >= 60) return 'B';
  if (marks >= 40) return 'C';
  return 'F';
}

console.log(`${courseName} (${batchYear}) - Active: ${isActive}`);
for (let i = 0; i < marksList.length; i++) {
  const m = marksList[i];
  console.log(`Student ${i + 1}: Marks=${m}, Grade=${evaluateGrade(m)}`);
}