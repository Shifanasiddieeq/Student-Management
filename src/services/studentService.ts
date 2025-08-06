import { StudentRepository } from '../repositories/studentRepository';
import { Student, CreateStudentRequest, UpdateStudentRequest } from '../models/student';

export class StudentService {
  private studentRepository: StudentRepository;

  constructor() {
    this.studentRepository = new StudentRepository();
  }

  async getAllStudents(): Promise<Student[]> {
    return this.studentRepository.getAllStudents();
  }

  async getStudentById(id: string): Promise<Student | null> {
    return this.studentRepository.getStudentById(id);
  }

  async createStudent(request: CreateStudentRequest): Promise<Student> {
    const newStudent: Student = {
      id: this.generateId(),
      ...request,
    };
    return this.studentRepository.createStudent(newStudent);
  }

  async updateStudent(id: string, request: UpdateStudentRequest): Promise<Student | null> {
    return this.studentRepository.updateStudent(id, request);
  }

  async deleteStudent(id: string): Promise<boolean> {
    return this.studentRepository.deleteStudent(id);
  }

  private generateId(): string {
    return Math.floor(Math.random() * 1000).toString();
  }
}
