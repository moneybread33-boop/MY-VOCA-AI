
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, VocabSet, WordEntry } from '../types';
import { extractWordsFromImage } from '../services/geminiService';

const CaptureView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [isProcessing, setIsProcessing] = useState(false);
  const [title, setTitle] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = async () => {
    if (!selectedImage) return;
    setIsProcessing(true);

    try {
      const base64Data = selectedImage.split(',')[1];
      const extractedWords = await extractWordsFromImage(base64Data, language);
      
      const newWords: WordEntry[] = extractedWords.map((w: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        original: w.original,
        translation: w.translation,
        sentence: w.sentence,
        sentenceTranslation: w.sentenceTranslation,
        language: language,
        createdAt: Date.now()
      }));

      const newSet: VocabSet = {
        id: Math.random().toString(36).substr(2, 9),
        title: title || `${new Date().toLocaleDateString()} 학습`,
        language: language,
        words: newWords,
        createdAt: Date.now()
      };

      const existingSets = JSON.parse(localStorage.getItem('vocabSets') || '[]');
      localStorage.setItem('vocabSets', JSON.stringify([newSet, ...existingSets]));
      
      navigate(`/set/${newSet.id}`);
    } catch (error) {
      console.error(error);
      alert('이미지 처리 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2 text-indigo-600">
          <i className="fas fa-camera"></i>
          새 단어장 만들기
        </h2>
        
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-600">학습 언어 선택</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: Language.ENGLISH, label: '영어', icon: 'fa-font' },
              { id: Language.JAPANESE, label: '일본어', icon: 'fa-torii-gate' },
              { id: Language.CHINESE, label: '중국어', icon: 'fa-dragon' }
            ].map((lang) => (
              <button
                key={lang.id}
                onClick={() => setLanguage(lang.id)}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                  language === lang.id 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                    : 'border-slate-100 bg-slate-50 text-slate-400 grayscale'
                }`}
              >
                <i className={`fas ${lang.icon} text-lg`}></i>
                <span className="text-xs font-bold">{lang.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-600">단어장 제목 (선택)</label>
          <input 
            type="text" 
            placeholder="예: 챕터 1 복습용"
            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="space-y-4 pt-2">
          {selectedImage ? (
            <div className="relative rounded-2xl overflow-hidden border-4 border-slate-100 group">
              <img src={selectedImage} alt="Captured" className="w-full h-64 object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full font-bold border border-white/50"
                >
                  사진 교체
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-64 border-4 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-300 hover:text-indigo-400 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group"
            >
              <i className="fas fa-image text-5xl mb-4 group-hover:scale-110 transition-transform"></i>
              <p className="font-bold">학습한 내용을 찍어주세요</p>
              <p className="text-xs mt-1">책, 필기 노트 무엇이든 가능합니다</p>
            </button>
          )}

          <input 
            type="file" 
            accept="image/*" 
            capture="environment" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
          />
        </div>

        <button
          disabled={!selectedImage || isProcessing}
          onClick={handleProcess}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
            !selectedImage || isProcessing
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98]'
          }`}
        >
          {isProcessing ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              <span>AI가 분석 중입니다...</span>
            </>
          ) : (
            <>
              <i className="fas fa-magic"></i>
              <span>단어장 자동 생성하기</span>
            </>
          )}
        </button>
      </div>

      {isProcessing && (
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-3 animate-pulse">
          <i className="fas fa-info-circle text-indigo-500 mt-1"></i>
          <div>
            <p className="text-sm font-bold text-indigo-700">Gemini AI가 분석 중입니다.</p>
            <p className="text-xs text-indigo-600 mt-0.5">이미지에서 단어와 예문을 추출하고 번역하는 데 약 5~10초가 소요됩니다.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaptureView;
