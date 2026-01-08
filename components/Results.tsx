
import React from 'react';
import { Question, QuizResult } from '../types';
import { QUIZ_DATA } from '../constants';
import Button from './Button';

interface ResultsProps {
  results: QuizResult[];
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ results, onRestart }) => {
  const correctCount = results.filter(r => r.isCorrect).length;
  const score = Math.round((correctCount / results.length) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center border border-slate-100">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-50 mb-6">
          <span className="text-4xl font-black text-indigo-600">{score}</span>
          <span className="text-indigo-400 text-sm mt-4">%</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">クイズ終了！</h1>
        <p className="text-slate-500 text-lg mb-8">
          あなたの正解数: <span className="font-bold text-slate-800">{correctCount}</span> / {results.length}
        </p>
        
        <Button onClick={onRestart} className="mx-auto">
          もう一度挑戦する
        </Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
          復習リスト
        </h2>
        {results.map((result, idx) => {
          const q = QUIZ_DATA.find(item => item.id === result.questionId);
          if (!q) return null;

          return (
            <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${result.isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                {result.isCorrect ? '✓' : '✕'}
              </div>
              <div className="flex-1 space-y-2">
                <p className="text-slate-800 font-medium leading-relaxed">{q.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-xs mb-1 uppercase">あなたの回答</span>
                    <span className={result.isCorrect ? 'text-emerald-600 font-bold' : 'text-rose-500 line-through'}>{result.userAnswer || '(無回答)'}</span>
                  </div>
                  <div className="p-2 bg-indigo-50 rounded-lg">
                    <span className="text-indigo-400 block text-xs mb-1 uppercase">正解</span>
                    <span className="text-indigo-700 font-bold">{q.answer}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Results;
