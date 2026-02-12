import React, { useEffect } from 'react';

const HomeScreen = ({ onStartRecording, toggleLanguage, currentLanguage }) => {
  // Add keyboard shortcut for spacebar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault(); // Prevent scrolling
        onStartRecording();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStartRecording]);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-display selection:bg-primary/20 transition-colors duration-500 flex flex-col relative overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-icons-round text-lg">mic</span>
          </div>
          <span className="font-semibold text-xl tracking-tight">VoiceRecord</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">
            저장된 기록
          </button>
          <button className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm">
            <span className="material-icons-round text-xl">settings</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center pt-20">
        {/* Language Toggle Pill */}
        <div className="mb-12 p-1.5 glass-panel rounded-full flex items-center shadow-lg border-white/50 dark:border-slate-800">
          <button
            onClick={() => toggleLanguage('ko-KR')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-all ${
              currentLanguage === 'ko-KR'
                ? 'bg-white dark:bg-primary text-slate-900 dark:text-white'
                : 'text-slate-500 dark:text-slate-400 hover:text-primary'
            }`}
          >
            한국어
          </button>
          <button
            onClick={() => toggleLanguage('en-US')}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
              currentLanguage === 'en-US'
                ? 'bg-white dark:bg-primary text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-primary'
            }`}
          >
            English
          </button>
        </div>

        {/* Hero Section */}
        <div className="max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white break-keep">
            생각을 기록하세요.
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium break-keep">
            버튼을 눌러 음성 녹음과 실시간 전사를 시작하세요.
          </p>
        </div>

        {/* Central Record Interaction */}
        <div className="relative group">
          {/* Decorative concentric circles */}
          <div className="absolute inset-0 -m-8 rounded-full border border-primary/5 dark:border-primary/10 scale-100 group-hover:scale-105 transition-transform duration-700"></div>
          <div className="absolute inset-0 -m-16 rounded-full border border-primary/5 dark:border-primary/5 scale-100 group-hover:scale-110 transition-transform duration-1000"></div>

          {/* Record Button */}
          <button
            onClick={onStartRecording}
            className="relative w-40 h-40 rounded-full bg-primary text-white flex flex-col items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 record-glow cursor-pointer z-10"
          >
            <span className="material-icons-round text-5xl mb-1">mic</span>
            <span className="text-xs font-bold tracking-widest uppercase opacity-80">Record</span>
          </button>
        </div>

        {/* Status & Hints */}
        <div className="mt-16 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 border border-white dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              마이크 연결됨: 준비 완료
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-sm">
            <kbd className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-800 font-sans text-xs border border-slate-300 dark:border-slate-700">
              Space
            </kbd>
            <span>를 눌러서 시작하기</span>
          </div>
        </div>
      </main>

      {/* Floating Helper UI */}
      <div className="fixed bottom-12 right-12 flex flex-col items-end gap-4 z-50 pointer-events-none md:pointer-events-auto">
        <div className="hidden md:flex glass-panel p-4 rounded-xl shadow-xl max-w-xs text-left border-white/40 dark:border-slate-800 pointer-events-auto">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-white dark:border-slate-700 bg-gray-200">
               {/* Use a placeholder or material icon if image fails */}
               <span className="material-icons-round text-3xl text-gray-400">account_circle</span>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">도움이 필요하신가요?</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-keep">
                녹음된 내용은 실시간으로 한국어와 영어로 번역될 수 있습니다.
              </p>
            </div>
          </div>
        </div>
        <button className="w-14 h-14 rounded-full bg-white dark:bg-slate-800 text-primary shadow-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all pointer-events-auto">
          <span className="material-icons-round">help_outline</span>
        </button>
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
      </div>
    </div>
  );
};

export default HomeScreen;
