import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import RecordingScreen from './components/RecordingScreen';
import ResultScreen from './components/ResultScreen';
import useSpeechRecognition from './hooks/useSpeechRecognition';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home', 'recording', 'result'
  const [currentLanguage, setCurrentLanguage] = useState('ko-KR');
  const { isRecording, transcript, interimTranscript, startRecording, stopRecording, setLanguage } = useSpeechRecognition();

  const handleStartRecording = () => {
    startRecording();
    setCurrentScreen('recording');
  };

  const handleStopRecording = () => {
    stopRecording();
    setCurrentScreen('result');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const toggleLanguage = (lang) => {
    setCurrentLanguage(lang);
    setLanguage(lang);
  };

  return (
    <div className="App">
      {currentScreen === 'home' && (
        <HomeScreen
          onStartRecording={handleStartRecording}
          toggleLanguage={toggleLanguage}
          currentLanguage={currentLanguage}
        />
      )}
      {currentScreen === 'recording' && (
        <RecordingScreen
          onStopRecording={handleStopRecording}
          currentLanguage={currentLanguage}
          interimTranscript={interimTranscript}
        />
      )}
      {currentScreen === 'result' && (
        <ResultScreen
          transcript={transcript}
          onBack={handleBackToHome}
        />
      )}
    </div>
  );
}

export default App;
