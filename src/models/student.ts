
export interface Student {
    id: string;
    name: string;
    age: number;
    grade: string;
  }
  
  export interface CreateStudentRequest {
    name: string;
    age: number;
    grade: string;
  }
  
  export interface UpdateStudentRequest {
    name?: string;
    age?: number;
    grade?: string;
  }
  