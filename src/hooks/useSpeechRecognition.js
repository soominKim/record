import { useState, useEffect, useRef, useCallback } from 'react';

const useSpeechRecognition = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'ko-KR'; // Default to Korean

      recognitionRef.current.onstart = () => {
        setIsRecording(true);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current.onresult = (event) => {
        let finalTrans = '';
        let interimTrans = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptSegment = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTrans += transcriptSegment;
          } else {
            interimTrans += transcriptSegment;
          }
        }

        if (finalTrans) {
            setTranscript((prev) => {
                const newTranscript = prev ? prev + ' ' + finalTrans : finalTrans;
                return newTranscript;
            });
        }
        setInterimTranscript(interimTrans);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        // Do not force stop on all errors (like 'no-speech'), but handling 'not-allowed' is important
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setIsRecording(false);
        }
      };
    } else {
      console.warn('Browser does not support Speech Recognition API');
    }

    return () => {
      if (recognitionRef.current) {
        // cleanup
        try {
            recognitionRef.current.stop();
        } catch (e) {
            // ignore
        }
      }
    };
  }, []);

  const startRecording = useCallback(() => {
    if (recognitionRef.current) {
        setTranscript('');
        setInterimTranscript('');
        try {
            recognitionRef.current.start();
        } catch (e) {
            console.error("Error starting recognition:", e);
        }
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  const setLanguage = useCallback((lang) => {
      if (recognitionRef.current) {
          recognitionRef.current.lang = lang;
      }
  }, []);

  return {
    isRecording,
    transcript,
    interimTranscript,
    startRecording,
    stopRecording,
    setLanguage
  };
};

export default useSpeechRecognition;
