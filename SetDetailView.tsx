
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { VocabSet, ReviewMode } from '../types';

const SetDetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [vocabSet, setVocabSet] = useState<VocabSet | null>(null);
  const [reviewMode, setReviewMode] = useState<ReviewMode>(ReviewMode.HIDDEN_ORIGINAL);
  const [showSentences, setShowSentences] = useState(true);
  const [revealedItems, setRevealedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem('vocabSets');
    if (saved) {
      const sets: VocabSet[] = JSON.parse(saved);
      const found = sets.find(s => s.id === id);
      if (found) {
        setVocabSet(found);
      } else {
        navigate('/');
      }
    }
  }, [id, navigate]);

  const toggleReveal = (wordId: string) => {
    const newRevealed = new Set(revealedItems);
    if (newRevealed.has(wordId)) {
      newRevealed.delete(wordId);
    } else {
      newRevealed.add(wordId);
    }
    setRevealedItems(newRevealed);
  };

  const revealAll = () => setRevealedItems(new Set(vocabSet?.words.map(w => w.id)));
  const hideAll = () => setRevealedItems(new Set());

  if (!vocabSet) return null;

  return (
    <div className="p-4 space-y-6 pb-32">
      <div className="flex items-center justify-between mb-2">
        <Link to="/" className="text-slate-500 flex items-center gap-1 text-sm font-medium">
          <i className="fas fa-chevron-left"></i>
          목록으로
        </Link>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <span className="text-xs font-bold text-slate-500">예문 포함</span>
            <div 
              onClick={() => setShowSentences(!showSentences)}
              className={`w-10 h-5 rounded-full relative transition-colors ${showSentences ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${showSentences ? 'left-6' : 'left-1'}`}></div>
            </div>
          </label>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">{vocabSet.title}</h2>
          <span className="bg-indigo-100 text-indigo-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">{vocabSet.language}</span>
        </div>
        <p className="text-slate-400 text-sm">총 {vocabSet.words.length}개의 단어 학습 중</p>
      </div>

      {/* Review Mode Selector */}
      <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1 shadow-inner">
        <button
          onClick={() => {
            setReviewMode(ReviewMode.HIDDEN_ORIGINAL);
            hideAll();
          }}
          className={`flex-1 py-3 px-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            reviewMode === ReviewMode.HIDDEN_ORIGINAL ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <i className="fas fa-language"></i>
          <span>한글만 보며 외우기</span>
        </button>
        <button
          onClick={() => {
            setReviewMode(ReviewMode.HIDDEN_TRANSLATION);
            hideAll();
          }}
          className={`flex-1 py-3 px-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            reviewMode === ReviewMode.HIDDEN_TRANSLATION ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <i className="fas fa-globe"></i>
          <span>원문만 보며 외우기</span>
        </button>
      </div>

      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">학습 카드</h3>
        <div className="flex gap-4">
          <button onClick={revealAll} className="text-indigo-600 text-xs font-bold">전체 공개</button>
          <button onClick={hideAll} className="text-slate-400 text-xs font-bold">전체 숨김</button>
        </div>
      </div>

      <div className="space-y-4">
        {vocabSet.words.map((word) => {
          const isRevealed = revealedItems.has(word.id);
          
          return (
            <div 
              key={word.id} 
              onClick={() => toggleReveal(word.id)}
              className={`bg-white rounded-3xl p-6 border-2 transition-all cursor-pointer select-none ${
                isRevealed ? 'border-indigo-100 shadow-md' : 'border-slate-50 shadow-sm hover:border-slate-200'
              }`}
            >
              <div className="space-y-5">
                {/* Word Section */}
                <div className="flex items-start justify-between">
                  <div className="space-y-3 flex-1">
                    {reviewMode === ReviewMode.HIDDEN_ORIGINAL ? (
                      <>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">의미 (KOR)</span>
                          <div className="text-xl font-bold text-slate-800">{word.translation}</div>
                        </div>
                        <div className={`transition-all duration-300 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-tighter">원문 ({vocabSet.language})</span>
                          <div className="text-2xl font-black text-indigo-600 leading-none">{word.original}</div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">원문 ({vocabSet.language})</span>
                          <div className="text-2xl font-black text-slate-800 leading-none">{word.original}</div>
                        </div>
                        <div className={`transition-all duration-300 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-tighter">의미 (KOR)</span>
                          <div className="text-xl font-bold text-indigo-600">{word.translation}</div>
                        </div>
                      </>
                    )}
                  </div>
                  {!isRevealed && (
                    <div className="bg-slate-50 w-10 h-10 rounded-2xl flex items-center justify-center text-slate-300 animate-pulse">
                      <i className="fas fa-question"></i>
                    </div>
                  )}
                </div>

                {/* Sentence Section */}
                {showSentences && (
                  <div className={`relative p-4 rounded-2xl transition-all duration-500 ${
                    isRevealed ? 'bg-indigo-50/50 border border-indigo-100' : 'bg-slate-50/50 border border-slate-100'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <i className="fas fa-quote-left text-slate-300 text-[10px]"></i>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">예문 복습</span>
                    </div>

                    {reviewMode === ReviewMode.HIDDEN_ORIGINAL ? (
                      <div className="space-y-2">
                        <p className="text-slate-600 text-sm font-medium leading-relaxed">{word.sentenceTranslation}</p>
                        {isRevealed ? (
                          <p className="text-indigo-700 text-sm font-bold italic leading-relaxed border-t border-indigo-100/50 pt-2">
                            {word.sentence}
                          </p>
                        ) : (
                          <div className="h-4 bg-slate-200/50 rounded-md w-3/4 animate-pulse"></div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-slate-800 text-sm font-bold leading-relaxed">{word.sentence}</p>
                        {isRevealed ? (
                          <p className="text-indigo-600 text-sm font-medium italic leading-relaxed border-t border-indigo-100/50 pt-2">
                            {word.sentenceTranslation}
                          </p>
                        ) : (
                          <div className="h-4 bg-slate-200/50 rounded-md w-3/4 animate-pulse"></div>
                        )}
                      </div>
                    )}
                    
                    {!isRevealed && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[1px] rounded-2xl">
                        <span className="text-[10px] font-black text-slate-400 tracking-tighter uppercase">탭하여 확인</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center py-10">
        <div className="inline-block p-4 rounded-full bg-slate-100 text-slate-400 mb-2">
          <i className="fas fa-flag-checkered text-xl"></i>
        </div>
        <p className="text-slate-400 text-xs font-bold">오늘의 학습을 완료하셨나요?</p>
      </div>
    </div>
  );
};

export default SetDetailView;
