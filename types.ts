
export interface Question {
  id: number;
  category: string;
  question: string;
  answer: string;
  note?: string;
}

export type AppState = 'HOME' | 'QUIZ' | 'RESULT';

export interface QuizResult {
  questionId: number;
  isCorrect: boolean;
  userAnswer: string;
}
