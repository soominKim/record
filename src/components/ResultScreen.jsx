import React from 'react';

const ResultScreen = ({ transcript, onBack }) => {
  const handleCopy = () => {
    if (transcript) {
        navigator.clipboard.writeText(transcript);
        // In a real app, we'd use a toast notification
    }
  };

  const currentDate = new Date().toLocaleDateString('ko-KR', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-200 min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500">
      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[0%] right-[0%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="w-full max-w-6xl mx-auto px-8 py-6 flex items-center justify-between z-10">
        <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors group"
        >
          <div className="w-10 h-10 flex items-center justify-center bg-white dark:bg-card-dark rounded-full soft-shadow group-hover:scale-105 transition-transform">
            <span className="material-icons-round text-lg">arrow_back</span>
          </div>
          <span className="font-medium">Library</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="bg-white/80 dark:bg-card-dark/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Saved to Cloud</span>
          </div>
        </div>
        <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-card-dark rounded-full soft-shadow">
          <span className="material-icons-round text-slate-500">more_horiz</span>
        </button>
      </nav>

      {/* Main Content Container */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20 z-10">
        {/* Header Section */}
        <div className="w-full max-w-4xl mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-2">New Recording</h1>
          <p className="text-slate-400 font-medium">Recorded {currentDate}</p>
        </div>

        {/* Transcription Result Card */}
        <div className="w-full max-w-4xl bg-white dark:bg-card-dark rounded-xl soft-shadow p-12 relative">
          {/* Metadata & Copy Bar */}
          <div className="relative z-10 flex items-center justify-between mb-10 border-b border-slate-50 dark:border-slate-800 pb-6 flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Korean (KO)
              </div>
              <div className="text-slate-400 text-sm font-medium">
                -- Accuracy
              </div>
            </div>
            <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              <span className="material-icons-round text-sm">content_copy</span>
              <span className="text-sm font-semibold">Copy Transcript</span>
            </button>
          </div>

          {/* Transcription Text Content */}
          <div className="space-y-8 min-h-[10rem]">
             {transcript ? (
                 transcript.split('\n').map((line, index) => (
                    <p key={index} className="text-2xl font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                        {line}
                    </p>
                 ))
             ) : (
                 <p className="text-slate-400 italic">No speech detected.</p>
             )}
          </div>

          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 p-8 pointer-events-none z-0">
            <span className="material-icons-round text-6xl text-slate-50 dark:text-slate-800 select-none">format_quote</span>
          </div>
        </div>

        {/* Floating Action Bar */}
        <div className="mt-12 flex items-center gap-4 flex-wrap justify-center">
          {/* Language Switcher */}
          <div className="flex bg-white dark:bg-card-dark p-1 rounded-full soft-shadow border border-slate-100 dark:border-slate-800">
            <button className="px-6 py-2 rounded-full bg-primary text-white text-sm font-bold shadow-md">KOR</button>
            <button className="px-6 py-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold transition-colors">ENG</button>
          </div>
          {/* Tool Actions */}
          <div className="flex gap-2">
            <button className="w-12 h-12 flex items-center justify-center bg-white dark:bg-card-dark rounded-full soft-shadow text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">
              <span className="material-icons-round">edit</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center bg-white dark:bg-card-dark rounded-full soft-shadow text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">
              <span className="material-icons-round">translate</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center bg-white dark:bg-card-dark rounded-full soft-shadow text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">
              <span className="material-icons-round">share</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer Visual Element */}
      <footer className="w-full py-8 flex flex-col items-center justify-center opacity-40 grayscale hover:grayscale-0 transition-all pointer-events-none">
        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-2">
          <span className="material-icons-round text-primary">graphic_eq</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Voice Flow Intelligence</span>
      </footer>
    </div>
  );
};

export default ResultScreen;
