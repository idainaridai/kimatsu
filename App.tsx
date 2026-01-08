
import React, { useState, useCallback } from 'react';
import { AppState, QuizResult, Question } from './types';
import { QUIZ_DATA } from './constants';
import QuizCard from './components/QuizCard';
import Results from './components/Results';
import Button from './components/Button';

// Fisher-Yates shuffle algorithm
const shuffleArray = (array: Question[]): Question[] => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('HOME');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>(QUIZ_DATA);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [results, setResults] = useState<QuizResult[]>([]);

  const startQuiz = (shouldShuffle: boolean = false) => {
    const questions = shouldShuffle ? shuffleArray(QUIZ_DATA) : [...QUIZ_DATA];
    setActiveQuestions(questions);
    setCurrentIdx(0);
    setResults([]);
    setAppState('QUIZ');
  };

  const handleAnswer = useCallback((userAnswer: string, isCorrect: boolean) => {
    const newResult: QuizResult = {
      questionId: activeQuestions[currentIdx].id,
      isCorrect,
      userAnswer
    };
    
    // 結果を保存
    setResults(prev => [...prev, newResult]);

    // 次の問題へ、または結果画面へ
    if (currentIdx < activeQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setAppState('RESULT');
    }
  }, [currentIdx, activeQuestions]);

  const restart = () => {
    setAppState('HOME');
    setCurrentIdx(0);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation / Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-bold text-lg">Ω</span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight hidden sm:block">
              科学史・哲学史 <span className="text-indigo-600">Q&A</span>
            </h1>
          </div>
          {appState !== 'HOME' && (
            <button 
              onClick={restart}
              className="text-slate-400 hover:text-slate-600 font-medium transition-colors text-sm"
            >
              中断する
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:py-12 flex flex-col items-center">
        {appState === 'HOME' && (
          <div className="max-w-2xl w-full text-center space-y-8 py-12 animate-in fade-in zoom-in duration-500">
            <div className="space-y-4">
              <h2 className="text-5xl font-black text-slate-900 leading-tight">
                古代から近代へ、<br/>
                <span className="text-indigo-600">科学史</span>を走破する
              </h2>
              <p className="text-lg text-slate-500 max-w-lg mx-auto">
                アリストテレス、アラビア科学、そして近代科学の誕生。<br/>
                講義資料に基づく全28問の問題集です。
              </p>
            </div>

            <div className="relative group max-w-md mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white border border-slate-100 rounded-2xl p-8 shadow-2xl">
                <div className="flex justify-around mb-8">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-slate-800">{QUIZ_DATA.length}</p>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">問題数</p>
                  </div>
                  <div className="w-px h-10 bg-slate-100 self-center"></div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-slate-800">20+</p>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">重要用語</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button fullWidth onClick={() => startQuiz(false)}>
                    通常順で開始
                  </Button>
                  <Button fullWidth variant="outline" onClick={() => startQuiz(true)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>
                    ランダム順で開始
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100 text-xs font-medium text-slate-500">
                    古代ギリシア
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100 text-xs font-medium text-slate-500">
                    アラビア・イスラム
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100 text-xs font-medium text-slate-500">
                    科学革命の胎動
                </div>
            </div>
          </div>
        )}

        {appState === 'QUIZ' && (
          <QuizCard 
            key={currentIdx}
            question={activeQuestions[currentIdx]} 
            currentIndex={currentIdx}
            totalQuestions={activeQuestions.length}
            onAnswer={handleAnswer}
          />
        )}

        {appState === 'RESULT' && (
          <Results results={results} onRestart={restart} />
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100 bg-white/50">
        <p>© 2024 Science History Q&A - 一問一答クイズ</p>
      </footer>
    </div>
  );
};

export default App;
