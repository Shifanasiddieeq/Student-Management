import { Request, Response } from 'express';
import { StudentService } from '../services/studentService';

export class StudentController {
  private studentService: StudentService;

  constructor() {
    this.studentService = new StudentService();
  }

  async getAllStudents(req: Request, res: Response): Promise<void> {
    const students = await this.studentService.getAllStudents();
    res.render('index', { students });
  }

  showCreateStudentForm(req: Request, res: Response): void {
    res.render('createStudent');
  }

  async createStudent(req: Request, res: Response): Promise<void> {
    const { name, age, grade } = req.body;
    await this.studentService.createStudent({ name, age, grade });
    res.redirect('/students');
  }

  async showEditStudentForm(req: Request, res: Response): Promise<void> {
    const studentId = req.params.id;
    const student = await this.studentService.getStudentById(studentId);
    if (!student) {
      res.status(404).send('Student not found');
      return;
    }
    res.render('editStudent', { student });
  }

  async updateStudent(req: Request, res: Response): Promise<void> {
    const studentId = req.params.id;
    const { name, age, grade } = req.body;
    const updatedStudent = await this.studentService.updateStudent(studentId, { name, age, grade });
    if (!updatedStudent) {
      res.status(404).send('Student not found');
      return;
    }
    res.redirect('/students');
  }

  async deleteStudent(req: Request, res: Response): Promise<void> {
    const studentId = req.params.id;
    console.log(studentId)
    const success = await this.studentService.deleteStudent(studentId);
    if (!success) {
      res.status(404).send('Student not found');
      return;
    }
    res.redirect('/students');
  }
}
