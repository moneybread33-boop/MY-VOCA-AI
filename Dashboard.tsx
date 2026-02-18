
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { VocabSet, Language } from '../types';

const Dashboard: React.FC = () => {
  const [vocabSets, setVocabSets] = useState<VocabSet[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('vocabSets');
    if (saved) {
      setVocabSets(JSON.parse(saved));
    }
  }, []);

  const getLanguageBadge = (lang: Language) => {
    switch (lang) {
      case Language.ENGLISH: return <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold uppercase">EN</span>;
      case Language.JAPANESE: return <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-bold uppercase">JA</span>;
      case Language.CHINESE: return <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs font-bold uppercase">ZH</span>;
      default: return null;
    }
  };

  const deleteSet = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('이 단어장을 삭제할까요?')) {
      const updated = vocabSets.filter(s => s.id !== id);
      setVocabSets(updated);
      localStorage.setItem('vocabSets', JSON.stringify(updated));
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">안녕하세요! 👋</h2>
        <p className="opacity-90 text-sm">오늘도 새로운 단어를 학습해볼까요?</p>
        <div className="mt-4 flex gap-4">
          <div className="bg-white/20 rounded-xl p-3 flex-1 backdrop-blur-sm">
            <div className="text-2xl font-bold">{vocabSets.length}</div>
            <div className="text-[10px] uppercase font-bold tracking-wider">전체 단어장</div>
          </div>
          <div className="bg-white/20 rounded-xl p-3 flex-1 backdrop-blur-sm">
            <div className="text-2xl font-bold">
              {vocabSets.reduce((acc, curr) => acc + curr.words.length, 0)}
            </div>
            <div className="text-[10px] uppercase font-bold tracking-wider">전체 단어</div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <i className="fas fa-bookmark text-indigo-500"></i>
            내 단어장 목록
          </h3>
          <Link to="/capture" className="text-indigo-600 text-xs font-bold hover:underline">새로 만들기</Link>
        </div>

        {vocabSets.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
            <div className="text-slate-300 text-5xl mb-4">
              <i className="fas fa-folder-open"></i>
            </div>
            <p className="text-slate-500 font-medium">저장된 단어장이 없습니다.</p>
            <p className="text-slate-400 text-xs mt-1">카메라로 단어를 찍어 추가해보세요!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {vocabSets.map(set => (
              <Link key={set.id} to={`/set/${set.id}`} className="group relative flex items-center justify-between bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <i className={`fas ${set.language === Language.ENGLISH ? 'fa-font' : set.language === Language.JAPANESE ? 'fa-torii-gate' : 'fa-dragon'} text-xl`}></i>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="font-bold text-slate-800">{set.title}</h4>
                      {getLanguageBadge(set.language)}
                    </div>
                    <p className="text-slate-400 text-xs">
                      {set.words.length}개 단어 • {new Date(set.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={(e) => deleteSet(set.id, e)}
                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
