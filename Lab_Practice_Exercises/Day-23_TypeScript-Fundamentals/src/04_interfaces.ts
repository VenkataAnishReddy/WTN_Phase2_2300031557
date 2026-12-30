// Exercise 5: Interfaces
export interface IStudentRecord {
  id: number;
  name: string;
  department: string;
  marks: number;
  isHonors(): boolean;
}

class HonorsStudent implements IStudentRecord {
  constructor(
    public id: number,
    public name: string,
    public department: string,
    public marks: number
  ) {}

  isHonors(): boolean {
    return this.marks >= 85;
  }
}

const record: IStudentRecord = new HonorsStudent(201, 'Sneha Patel', 'IT', 95);
console.log(`${record.name} Honors?`, record.isHonors());