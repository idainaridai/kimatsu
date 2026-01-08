
import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types';
import Button from './Button';

interface QuizCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (answer: string, isCorrect: boolean) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, currentIndex, totalQuestions, onAnswer }) => {
  const [userInput, setUserInput] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 問題が変わった際にフォーカスを当てる（keyが変わるので再実行される）
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAnswered) {
      handleNext();
      return;
    }
    if (!userInput.trim()) return;
    setIsAnswered(true);
  };

  const handleNext = () => {
    const isCorrect = userInput.trim() === question.answer;
    onAnswer(userInput, isCorrect);
  };

  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-slate-500">
          <span>問題 {currentIndex + 1} / {totalQuestions}</span>
          <span>{Math.round(progress)}% 完了</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4">
            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider">
                {question.category}
            </span>
        </div>

        <div className="mt-4 space-y-8">
          <h2 className="text-2xl font-bold text-slate-800 leading-relaxed">
            {question.question}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={userInput}
                onChange={(e) => !isAnswered && setUserInput(e.target.value)}
                readOnly={isAnswered}
                placeholder="回答を入力..."
                className={`w-full px-6 py-4 text-xl rounded-xl border-2 transition-all duration-200 outline-none
                  ${isAnswered 
                    ? (userInput.trim() === question.answer ? 'border-emerald-500 bg-emerald-50 cursor-default' : 'border-rose-500 bg-rose-50 cursor-default')
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100'
                  }`}
              />
              {isAnswered && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  {userInput.trim() === question.answer ? (
                    <span className="text-emerald-500 text-3xl">✓</span>
                  ) : (
                    <span className="text-rose-500 text-3xl">✕</span>
                  )}
                </div>
              )}
            </div>

            {!isAnswered ? (
              <Button fullWidth type="submit">回答する</Button>
            ) : (
              <div className="animate-in fade-in zoom-in duration-300">
                <div className={`p-4 rounded-xl mb-4 ${userInput.trim() === question.answer ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  <p className="font-bold text-sm mb-1">正解:</p>
                  <p className="text-2xl font-black">{question.answer}</p>
                </div>
                <Button fullWidth type="submit" variant="secondary">
                  次の問題へ
                </Button>
                <p className="text-center text-xs text-slate-400 mt-3 italic">Enterキーでも次に進めます</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
