import React, { useState, useEffect, useMemo } from 'react';

const RecordingScreen = ({ onStopRecording, currentLanguage, interimTranscript }) => {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Generate random bars for waveform visualization - Memoize to prevent re-generation on render
  const bars = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    id: i,
    animationDelay: `${Math.random() * 0.5}s`,
    animationDuration: `${0.4 + Math.random() * 0.6}s`
  })), []);

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-500 relative">
      {/* Subtle Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="blob bg-primary w-[500px] h-[500px] rounded-full top-[-10%] left-[-10%]"></div>
        <div className="blob bg-purple-400 w-[600px] h-[600px] rounded-full bottom-[-20%] right-[-10%]"></div>
        <div className="blob bg-teal-400 w-[400px] h-[400px] rounded-full top-[20%] right-[10%] opacity-10"></div>
      </div>

      {/* Navigation / Top Bar */}
      <nav className="fixed top-8 w-full max-w-4xl px-8 flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-icons-round text-sm">mic</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">VocalFlow</span>
        </div>
        {/* Dimmable Language Toggle */}
        <div className="bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-full flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
          <button className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${currentLanguage === 'ko-KR' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
            한국어
          </button>
          <button className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${currentLanguage === 'en-US' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
            English
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center w-full max-w-2xl px-6 relative z-10 pb-40">
        {/* Recording Status Indicator */}
        <div className="mb-12 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 rounded-full border border-red-100 dark:border-red-900/30">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-red-600 dark:text-red-400 tracking-widest uppercase">Recording</span>
          </div>
          <h1 className="text-6xl font-semibold font-mono tracking-tighter text-slate-900 dark:text-white">
            {formatTime(duration)}
          </h1>
        </div>

        {/* Central Action Hub & Waveform */}
        <div className="relative w-full flex flex-col items-center">
          {/* Organic Waveform Visualization */}
          <div className="w-full h-48 flex items-center justify-center waveform-container mb-12">
            <div className="flex items-end gap-1.5 h-full">
              {bars.map((bar) => (
                <div
                  key={bar.id}
                  className="w-1.5 rounded-full transition-all"
                  style={{
                    height: '20%',
                    backgroundColor: bar.id % 3 === 0 ? '#2b8cee' : (bar.id % 3 === 1 ? '#2dd4bf' : '#c084fc'),
                    animationName: 'waveform',
                    animationDuration: bar.animationDuration,
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    animationDirection: 'alternate',
                    animationDelay: bar.animationDelay
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* Stop Button */}
          <button
            onClick={onStopRecording}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-full scale-110 blur-xl group-hover:bg-primary/30 transition-all duration-300"></div>
            <div className="relative w-24 h-24 bg-white dark:bg-slate-800 rounded-full shadow-2xl flex items-center justify-center border border-slate-100 dark:border-slate-700 transition-transform active:scale-95">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-icons-round text-3xl">stop</span>
              </div>
            </div>
          </button>
          <span className="mt-6 text-sm font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">Tap to Stop</span>
        </div>
      </main>

      {/* Transcription Preview (Peek) */}
      <div className="fixed bottom-12 w-full max-w-xl px-6 z-20">
        <div className="glass-panel p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-3">
             <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="material-icons-round text-xs text-gray-500">person</span>
             </div>
            <span className="text-xs font-semibold text-primary">Live Transcription</span>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium min-h-[3rem]">
            {interimTranscript || "Listening..."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecordingScreen;
