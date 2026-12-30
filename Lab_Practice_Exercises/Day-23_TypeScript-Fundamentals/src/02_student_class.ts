// Exercise 3: Student class with properties, constructor, and methods
export class Student {
  constructor(
    public studentId: number,
    public studentName: string,
    public department: string,
    public email: string,
    public marks: number
  ) {}

  getStatus(): string {
    return this.marks >= 40 ? 'PASS' : 'FAIL';
  }

  display(): void {
    console.log(
      `[#${this.studentId}] ${this.studentName} | ${this.department} | ${this.email} | Marks: ${this.marks} (${this.getStatus()})`
    );
  }
}

const s1 = new Student(1, 'Anish Kumar', 'CSE', 'anish@example.com', 91.5);
s1.display();