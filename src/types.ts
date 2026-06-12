export interface Course {
  id: string;
  name: string;
  target: string;
  duration: string;
  description: string;
  features: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface Inquiry {
  id: string;
  studentName: string;
  studentPhone: string;
  className: string;
  targetExam: string;
  message: string;
  date: string;
  status: 'Pending' | 'Contacted' | 'Enrolled';
}

export interface Testimonial {
  id: string;
  name: string;
  achievement: string;
  quote: string;
  year: string;
  score: string;
}
