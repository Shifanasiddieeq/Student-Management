import express from 'express';
import { StudentController } from './controllers/studentController';
import path from 'path'

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const studentController = new StudentController();

app.get('/',(req,res)=>{res.redirect('/students')})
app.get('/students', studentController.getAllStudents.bind(studentController));
app.get('/students/create', studentController.showCreateStudentForm.bind(studentController));
app.post('/students/create', studentController.createStudent.bind(studentController));
app.get('/students/edit/:id', studentController.showEditStudentForm.bind(studentController));
app.post('/students/edit/:id', studentController.updateStudent.bind(studentController));
app.get('/students/delete/:id', studentController.deleteStudent.bind(studentController));

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
