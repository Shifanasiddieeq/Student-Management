import { Student } from '../models/student';

export class StudentRepository {
  private students: Student[] = [];

  getAllStudents(): Student[] {
    return this.students;
  }

  getStudentById(id: string): Student | null {
    return this.students.find(student => student.id === id) || null;
  }

  createStudent(student: Student): Student {
    this.students.push(student);
    return student;
  }

  updateStudent(id: string, updatedStudent: Partial<Student>): Student | null {
    const student = this.getStudentById(id);
    if (student) {
      Object.assign(student, updatedStudent);
      return student;
    }
    return null;
  }

  deleteStudent(id: string): boolean {
    const index = this.students.findIndex(student => student.id === id);
    if (index !== -1) {
      this.students.splice(index, 1);
      return true;
    }
    return false;
  }
}
