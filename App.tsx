/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  Hash,
  Volume2,
  Award,
  BookOpen,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Compass,
  ArrowLeft,
  Sparkles,
  Plus,
  Minus,
  HelpCircle
} from 'lucide-react';
import {
  NUMBER_QUESTIONS,
  TIME_QUESTIONS,
  getSpanishTimeAndExplanation,
  SPANISH_NUMBERS_THEORY,
  SPANISH_TIME_THEORY,
  Question
} from './data';

// --- Sound Synthesizer via Web Audio API ---
const playSound = (type: 'success' | 'fail' | 'click' | 'victory') => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'success') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc2.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 0.35);
      osc2.stop(ctx.currentTime + 0.35);
    } else if (type === 'fail') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(95, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'victory') {
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.25);
      });
    }
  } catch (e) {
    console.log('Audio Context not started or supported:', e);
  }
};

// --- Text To Speech for Spanish Pronunciation ---
const speakSpanish = (text: string) => {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[¿?.!,]/g, "").trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'es-ES';
      utterance.rate = 0.82;
      window.speechSynthesis.speak(utterance);
    }
  } catch (e) {
    console.log('TTS Error:', e);
  }
};

// --- SVG Analog Clock Component in Frosted Glass Design ---
interface AnalogClockProps {
  hour: number;
  minute: number;
  size?: number;
}

function AnalogClock({ hour, minute, size = 200 }: AnalogClockProps) {
  const minuteAngle = minute * 6;
  const hourAngle = ((hour % 12) * 30) + (minute * 0.5);

  const hourPositions = [
    { num: 12, angle: 0 },
    { num: 1, angle: 30 },
    { num: 2, angle: 60 },
    { num: 3, angle: 90 },
    { num: 4, angle: 120 },
    { num: 5, angle: 150 },
    { num: 6, angle: 180 },
    { num: 7, angle: 210 },
    { num: 8, angle: 240 },
    { num: 9, angle: 270 },
    { num: 10, angle: 300 },
    { num: 11, angle: 330 },
  ];

  return (
    <div className="relative flex justify-center items-center select-none" style={{ width: size, height: size }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        className="drop-shadow-2xl"
        aria-label={`Analog Clock showing ${hour}:${minute < 10 ? '0' + minute : minute}`}
      >
        {/* Outer Case Ring with premium glowing glass finish */}
        <circle cx="100" cy="100" r="94" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="6" />
        <circle cx="100" cy="100" r="88" fill="rgba(15, 23, 42, 0.55)" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="2" />

        {/* Hour Ticks and Numbers */}
        {hourPositions.map((p) => {
          const angleRad = (p.angle * Math.PI) / 180;
          const x1 = 100 + 82 * Math.sin(angleRad);
          const y1 = 100 - 82 * Math.cos(angleRad);
          const x2 = 100 + 74 * Math.sin(angleRad);
          const y2 = 100 - 74 * Math.cos(angleRad);

          const numX = 100 + 58 * Math.sin(angleRad);
          const numY = 100 - 58 * Math.cos(angleRad) + 4;

          const isMajor = p.num % 3 === 0;

          return (
            <g key={p.num}>
              {/* Tick Marks */}
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isMajor ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)'}
                strokeWidth={isMajor ? '2.5' : '1.2'}
                strokeLinecap="round"
              />
              {/* Hour Labels */}
              <text
                x={numX}
                y={numY}
                textAnchor="middle"
                className={`font-sans font-black cursor-default select-none ${
                  isMajor ? 'text-[15px] fill-indigo-200' : 'text-[11px] fill-slate-400'
                }`}
              >
                {p.num}
              </text>
            </g>
          );
        })}

        {/* Small 1-minute tick dots */}
        {Array.from({ length: 60 }).map((_, i) => {
          if (i % 5 === 0) return null;
          const angleRad = (i * 6 * Math.PI) / 180;
          const x = 100 + 80 * Math.sin(angleRad);
          const y = 100 - 80 * Math.cos(angleRad);
          return <circle key={i} cx={x} cy={y} r="1" fill="rgba(255, 255, 255, 0.15)" />;
        })}

        {/* Hour Hand */}
        <line
          x1="100"
          y1="100"
          x2={100 + 44 * Math.sin((hourAngle * Math.PI) / 180)}
          y2={100 - 44 * Math.cos((hourAngle * Math.PI) / 180)}
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Minute Hand */}
        <line
          x1="100"
          y1="100"
          x2={100 + 66 * Math.sin((minuteAngle * Math.PI) / 180)}
          y2={100 - 66 * Math.cos((minuteAngle * Math.PI) / 180)}
          stroke="#818cf8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Center Premium Blue Pin */}
        <circle cx="100" cy="100" r="6" fill="#6366f1" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="2" fill="#ffffff" />
      </svg>
    </div>
  );
}

export default function App() {
  // Navigation
  const [currentTab, setCurrentTab] = useState<'menu' | 'quiz_numbers' | 'quiz_time' | 'quiz_marathon' | 'playground' | 'theory'>('menu');

  // Quiz State
  const [activeQuiz, setActiveQuiz] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongQuestions, setWrongQuestions] = useState<Question[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  // Playground State
  const [playgroundHour, setPlaygroundHour] = useState(10);
  const [playgroundMinute, setPlaygroundMinute] = useState(10);

  // Theory Tab Selection
  const [theorySubtab, setTheorySubtab] = useState<'numbers' | 'time'>('numbers');

  // Navigation handlers
  const handleBackToMenu = () => {
    playSound('click');
    setCurrentTab('menu');
    setQuizFinished(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const startQuiz = (type: 'numbers' | 'time' | 'marathon') => {
    playSound('click');
    let questionsPool: Question[] = [];
    if (type === 'numbers') {
      questionsPool = [...NUMBER_QUESTIONS];
    } else if (type === 'time') {
      questionsPool = [...TIME_QUESTIONS];
    } else {
      questionsPool = [...NUMBER_QUESTIONS, ...TIME_QUESTIONS];
    }

    const shuffled = questionsPool.sort(() => Math.random() - 0.5);
    setActiveQuiz(shuffled);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setWrongQuestions([]);
    setQuizFinished(false);
    
    if (type === 'numbers') {
      setCurrentTab('quiz_numbers');
    } else if (type === 'time') {
      setCurrentTab('quiz_time');
    } else {
      setCurrentTab('quiz_marathon');
    }
  };

  const currentQuestion = activeQuiz[currentQuestionIndex];

  // Option submission
  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    playSound('click');
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (isAnswered || !selectedOption || !currentQuestion) return;

    const isCorrect = selectedOption === currentQuestion.answer;
    setIsAnswered(true);

    if (isCorrect) {
      playSound('success');
      setScore((prev) => prev + 1);
      speakSpanish(currentQuestion.answer);
    } else {
      playSound('fail');
      setWrongQuestions((prev) => [...prev, currentQuestion]);
    }
  };

  const handleNextQuestion = () => {
    playSound('click');
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIndex + 1 < activeQuiz.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      playSound('victory');
      setQuizFinished(true);
    }
  };

  // Preset time values for laboratory
  const timePresets = [
    { label: '01:00', h: 1, m: 0 },
    { label: '03:15', h: 3, m: 15 },
    { label: '06:30', h: 6, m: 30 },
    { label: '09:45', h: 9, m: 45 },
    { label: '12:00', h: 12, m: 0 },
    { label: '10:10', h: 10, m: 10 },
    { label: '02:50', h: 2, m: 50 },
    { label: '05:05', h: 5, m: 5 },
  ];

  // Play audio for current playground time
  const playPlaygroundTTS = () => {
    const { spanish } = getSpanishTimeAndExplanation(playgroundHour, playgroundMinute);
    speakSpanish(spanish);
  };

  const currentPlaygroundCalculations = useMemo(() => {
    return getSpanishTimeAndExplanation(playgroundHour, playgroundMinute);
  }, [playgroundHour, playgroundMinute]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-slate-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col justify-between relative overflow-hidden">
      
      {/* Background visual glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none"></div>

      {/* --- App Header in Frosted style --- */}
      <header className="bg-white/5 backdrop-blur-xl border-b border-white/10 py-4 px-6 sticky top-0 z-10 shadow-lg shadow-black/10">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleBackToMenu}>
            <div className="bg-indigo-500 text-white p-2.5 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">Իսպաներեն. Թվեր և Ժամ</h1>
              <p className="text-xs text-slate-300 font-medium">Արդյունավետ ուսուցում հայերեն բացատրություններով</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="flex gap-1 bg-white/5 p-1 rounded-md border border-white/10">
              <span className="w-6 h-4 bg-red-600 rounded-xs inline-block shadow-sm" title="Armenia"></span>
              <span className="w-6 h-4 bg-yellow-400 rounded-xs inline-block shadow-sm" title="Armenia"></span>
              <span className="w-6 h-4 bg-blue-600 rounded-xs inline-block shadow-sm" title="Armenia"></span>
            </span>
            <span className="text-xs text-slate-400 font-semibold px-1">➜</span>
            <span className="flex flex-col h-6 w-8 relative overflow-hidden rounded-md shadow-sm border border-white/10" title="Spain">
              <span className="bg-red-600 h-1/4 w-full"></span>
              <span className="bg-yellow-500 h-2/4 w-full"></span>
              <span className="bg-red-600 h-1/4 w-full"></span>
            </span>
          </div>
        </div>
      </header>

      {/* --- Main Workspace Container --- */}
      <main className="flex-grow max-w-4xl w-full mx-auto p-4 md:p-6 z-2">
        <AnimatePresence mode="wait">
          
          {/* ==================== MAIN MENU ==================== */}
          {currentTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="text-center py-6">
                <h2 className="text-3xl font-black text-white tracking-tight">Բարի գալուստ իսպաներենի աշխարհ։</h2>
                <p className="text-slate-300 mt-2 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
                  Սովորեք իսպաներեն թվերն ու ժամերը տեսողական խաղերի և մանրամասն հայերեն բացատրությունների միջոցով:
                </p>
              </div>

              {/* Game Cards Bento Grid (Frosted Glass panels) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 1. Numbers Game */}
                <div
                  id="btn_quiz_numbers"
                  onClick={() => startQuiz('numbers')}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/10 hover:shadow-indigo-500/10 hover:border-indigo-500/30 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Hash className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">«Թվեր 1-200» Խաղ</h3>
                    <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                      15 հարցից կազմված թեստ: Յուրացրեք իսպաներեն հաշվելու կանոնները 1-ից մինչև 200՝ բացատրություններով:
                    </p>
                  </div>
                  <div className="flex items-center text-indigo-300 font-bold text-xs mt-4 group-hover:translate-x-1 transition-transform">
                    Սկսել խաղալ <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 2. Visual Clock Game */}
                <div
                  id="btn_quiz_time"
                  onClick={() => startQuiz('time')}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/10 hover:shadow-blue-500/10 hover:border-blue-500/30 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">«Ժամը քանիսն է» Խաղ</h3>
                    <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                      15 հարցից կազմված թեստ: Նայեք գեղեցիկ անալոգային ժամացույցին և ընտրեք ճիշտ իսպաներեն արտահայտությունը:
                    </p>
                  </div>
                  <div className="flex items-center text-blue-300 font-bold text-xs mt-4 group-hover:translate-x-1 transition-transform">
                    Սկսել խաղալ <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 3. Combined Marathon */}
                <div
                  id="btn_quiz_marathon"
                  onClick={() => startQuiz('marathon')}
                  className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-purple-500/15 hover:border-purple-500/30 hover:bg-white/10 transition-all cursor-pointer group md:col-span-2 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="bg-purple-500/20 text-purple-300 p-2 rounded-lg border border-purple-500/30">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black tracking-widest text-purple-300 uppercase">Լիարժեք ստուգում</span>
                    </div>
                    <h3 className="text-lg font-bold text-white pt-1">Մեծ Մարաթոն (Ամբողջական 30 հարց)</h3>
                    <p className="text-slate-300 text-xs max-w-xl leading-relaxed">
                      Միավորում է թվերն ու ժամերը մեկ մեծ 30-հարցանոց թեստի մեջ: Կատարյալ է գիտելիքները լիարժեք ամրապնդելու համար:
                    </p>
                  </div>
                  <div className="flex items-center bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-all">
                    Սկսել Մարաթոնը <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 4. Clock Playground */}
                <div
                  id="btn_playground"
                  onClick={() => { playSound('click'); setCurrentTab('playground'); }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-500/30 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 w-12 h-12 rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Compass className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Ժամացույցի Լաբորատորիա</h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Ինտերակտիվ գործիք: Փոփոխեք ժամն ու րոպեն, տեսեք ժամացույցի սլաքների շարժը, լսեք արտասանությունը և կարդացեք կանոնները:
                    </p>
                  </div>
                  <div className="flex items-center text-emerald-300 font-bold text-xs mt-4 group-hover:translate-x-1 transition-transform">
                    Բացել Լաբորատորիան <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 5. Theory & Rules */}
                <div
                  id="btn_theory"
                  onClick={() => { playSound('click'); setCurrentTab('theory'); }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-rose-500/10 hover:border-rose-500/30 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 w-12 h-12 rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Տեսություն և Բառարան</h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Կանոնավորված տեղեկագիրք, որտեղ հայերենով մանրամասն բացատրվում են իսպաներեն թվերի և ժամերի կառուցվածքային կանոնները:
                    </p>
                  </div>
                  <div className="flex items-center text-rose-300 font-bold text-xs mt-4 group-hover:translate-x-1 transition-transform">
                    Ուսումնասիրել <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

              </div>
            </motion.div>
          )}


          {/* ==================== QUIZ GAMES (Numbers, Time, Marathon) ==================== */}
          {(currentTab === 'quiz_numbers' || currentTab === 'quiz_time' || currentTab === 'quiz_marathon') && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              {/* Back & Title */}
              <div className="flex items-center justify-between pb-2">
                <button
                  onClick={handleBackToMenu}
                  className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white font-semibold bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4" /> Գլխավոր Մենյու
                </button>
                <div className="text-right">
                  <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest bg-indigo-500/20 px-2.5 py-1 rounded-md border border-indigo-500/30">
                    {currentTab === 'quiz_numbers' ? 'Թվեր 1-200' : currentTab === 'quiz_time' ? 'Ժամեր' : 'Մարաթոն'}
                  </span>
                </div>
              </div>

              {!quizFinished ? (
                // Active Quiz Content
                <div className="space-y-6">
                  {/* Progress bar */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-5 shadow-lg space-y-2">
                    <div className="flex justify-between items-center text-xs text-slate-300 font-bold">
                      <span>Հարց {currentQuestionIndex + 1} / {activeQuiz.length}</span>
                      <span className="text-amber-300">Միավորներ՝ {score}</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-300 shadow-lg shadow-indigo-500/50"
                        style={{ width: `${((currentQuestionIndex + 1) / activeQuiz.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question block */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg space-y-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold">
                        <HelpCircle className="w-3.5 h-3.5" /> Ընտրեք ճիշտ տարբերակը
                      </div>
                      <h3 className="text-xl md:text-2xl font-extrabold text-white leading-tight">
                        {currentQuestion?.question}
                      </h3>
                    </div>

                    {/* If visual time question, render analogue clock! */}
                    {currentQuestion?.type === 'time' && currentQuestion.timeConfig && (
                      <div className="flex flex-col items-center justify-center p-6 bg-slate-900/30 border border-white/10 rounded-3xl max-w-xs mx-auto backdrop-blur-md shadow-inner">
                        <AnalogClock
                          hour={currentQuestion.timeConfig.hour}
                          minute={currentQuestion.timeConfig.minute}
                          size={180}
                        />
                        <div className="mt-4 text-sm font-black text-indigo-200 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full shadow-md">
                          {currentQuestion.timeConfig.hour < 10 ? '0' + currentQuestion.timeConfig.hour : currentQuestion.timeConfig.hour}
                          :{currentQuestion.timeConfig.minute < 10 ? '0' + currentQuestion.timeConfig.minute : currentQuestion.timeConfig.minute}
                        </div>
                      </div>
                    )}

                    {/* Options Stack */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {currentQuestion?.options.map((option, idx) => {
                        const isSelected = selectedOption === option;
                        const isCorrect = option === currentQuestion.answer;
                        
                        let optionStyle = "border-white/10 bg-white/5 hover:bg-white/10 text-slate-100";
                        if (isSelected) {
                          optionStyle = "border-indigo-500/50 bg-indigo-500/20 text-indigo-200 shadow-lg shadow-indigo-500/10";
                        }
                        if (isAnswered) {
                          if (isCorrect) {
                            optionStyle = "border-emerald-500/50 bg-emerald-500/20 text-emerald-200";
                          } else if (isSelected) {
                            optionStyle = "border-rose-500/50 bg-rose-500/20 text-rose-200";
                          } else {
                            optionStyle = "border-white/5 bg-white/0 text-slate-500 cursor-not-allowed";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            id={`opt_${idx}`}
                            onClick={() => handleSelectOption(option)}
                            disabled={isAnswered}
                            className={`flex justify-between items-center p-4 border rounded-xl text-left font-bold text-sm md:text-base transition-all ${optionStyle}`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs text-slate-300 font-bold">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{option}</span>
                            </span>
                            
                            <div className="flex items-center gap-2">
                              {option === currentQuestion.answer && isAnswered && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakSpanish(option);
                                  }}
                                  className="p-1.5 rounded-md hover:bg-emerald-500/20 text-emerald-300 transition-colors"
                                  title="Listen pronunciation"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              )}
                              
                              {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                              {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Action buttons */}
                    <div className="flex justify-end pt-2">
                      {!isAnswered ? (
                        <button
                          id="btn_submit_answer"
                          onClick={handleSubmitAnswer}
                          disabled={!selectedOption}
                          className={`px-6 py-3 rounded-xl text-sm font-extrabold shadow-lg transition-all ${
                            selectedOption
                              ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-indigo-500/20 cursor-pointer hover:scale-[1.02]'
                              : 'bg-white/5 text-slate-500 border border-white/10 cursor-not-allowed'
                          }`}
                        >
                          Ստուգել պատասխանը
                        </button>
                      ) : (
                        <button
                          id="btn_next_question"
                          onClick={handleNextQuestion}
                          className="px-6 py-3 rounded-xl text-sm font-extrabold bg-slate-100 hover:bg-white text-slate-900 shadow-md flex items-center gap-1 hover:scale-[1.02] transition-all"
                        >
                          {currentQuestionIndex + 1 < activeQuiz.length ? 'Հաջորդ հարցը' : 'Ավարտել թեստը'}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Explanation feedback block with beautiful Frosted details */}
                  <AnimatePresence>
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className={`p-5 rounded-2xl border backdrop-blur-md shadow-lg space-y-2 ${
                          selectedOption === currentQuestion.answer
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-100'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-100'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-black text-sm">
                          {selectedOption === currentQuestion.answer ? (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-xs">Ճիշտ է</span>
                          ) : (
                            <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-0.5 rounded-full text-xs">Սխալ է</span>
                          )}
                          <span className="text-slate-200">Բացատրություն.</span>
                        </div>
                        <p className="text-xs md:text-sm font-medium leading-relaxed text-slate-200">
                          {currentQuestion?.explanation}
                        </p>
                        <div className="pt-1 flex items-center gap-1 text-xs font-semibold text-slate-400">
                          <span>Արտասանություն՝</span>
                          <button
                            onClick={() => speakSpanish(currentQuestion.answer)}
                            className="inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-200 px-2 py-0.5 rounded-md hover:bg-indigo-500/10 transition-colors"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span className="underline italic">{currentQuestion.answer}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                // Celebration & Results screen in Frosted Glass Theme
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl text-center space-y-6"
                >
                  <div className="relative inline-flex items-center justify-center p-4 bg-indigo-500/10 text-indigo-300 rounded-full mx-auto mb-2 animate-bounce border border-indigo-500/20 shadow-lg shadow-indigo-500/5">
                    <Award className="w-12 h-12" />
                  </div>
                  
                  <div className="space-y-1 max-w-md mx-auto">
                    <h3 className="text-2xl font-black text-white">Շնորհավորո՛ւմ ենք</h3>
                    <p className="text-slate-300 text-xs md:text-sm">
                      Դուք հաջողությամբ ավարտեցիք իսպաներենի {currentTab === 'quiz_numbers' ? 'թվերի' : currentTab === 'quiz_time' ? 'ժամերի' : 'մարաթոնի'} թեստը:
                    </p>
                  </div>

                  {/* Score circle */}
                  <div className="py-4">
                    <div className="inline-flex flex-col items-center justify-center w-32 h-32 rounded-full border-4 border-indigo-400/50 bg-indigo-950/40 shadow-xl shadow-indigo-500/10">
                      <span className="text-3xl font-black text-white">{score} / {activeQuiz.length}</span>
                      <span className="text-xs text-indigo-300 font-bold mt-1">
                        {Math.round((score / activeQuiz.length) * 100)}% Ճիշտ
                      </span>
                    </div>
                  </div>

                  {/* Motivational feedback based on score */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 max-w-lg mx-auto backdrop-blur-sm">
                    <p className="text-sm font-bold text-slate-200">
                      {score === activeQuiz.length
                        ? '✨ Ֆանտաստիկ արդյունք: Դուք կատարելապես տիրապետում եք այս նյութին:'
                        : score >= activeQuiz.length * 0.7
                        ? '👍 Շատ լավ արդյունք: Դուք հիանալի առաջընթաց ունեք:'
                        : '🌱 Լավ սկիզբ է: Կարդացեք տեսությունը և փորձեք կրկին՝ ավելի բարձր գնահատական ստանալու համար:'}
                    </p>
                  </div>

                  {/* Review Mistakes Section */}
                  {wrongQuestions.length > 0 && (
                    <div className="text-left max-w-xl mx-auto space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Վերանայենք սխալները.</h4>
                      <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                        {wrongQuestions.map((q, idx) => (
                          <div key={idx} className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-xl space-y-1">
                            <div className="flex items-start justify-between">
                              <span className="text-xs font-bold text-slate-200 leading-tight">{q.question}</span>
                              <span className="text-[11px] font-black text-emerald-400 shrink-0 ml-2">Ճիշտը՝ {q.answer}</span>
                            </div>
                            <p className="text-[11px] text-slate-300 font-medium">{q.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Option Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                    <button
                      onClick={() => startQuiz(currentTab === 'quiz_numbers' ? 'numbers' : currentTab === 'quiz_time' ? 'time' : 'marathon')}
                      className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" /> Կրկնել թեստը
                    </button>
                    <button
                      onClick={handleBackToMenu}
                      className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-extrabold text-sm shadow-md hover:bg-white/10 transition-colors"
                    >
                      Վերադառնալ Մենյու
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}


          {/* ==================== INTERACTIVE CLOCK PLAYGROUND ==================== */}
          {currentTab === 'playground' && (
            <motion.div
              key="playground"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Top navigation header */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handleBackToMenu}
                  className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white font-semibold bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4" /> Գլխավոր Մենյու
                </button>
                <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold">
                  <Compass className="w-3.5 h-3.5" /> Ինտերակտիվ Լաբորատորիա
                </span>
              </div>

              {/* Main Playground Bento Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                
                {/* Left Side: Visual Clock Frame */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col justify-center items-center space-y-4 md:col-span-5">
                  <AnalogClock hour={playgroundHour} minute={playgroundMinute} size={210} />
                  
                  {/* Digital Display and Speaker */}
                  <div className="flex items-center gap-2">
                    <div className="px-5 py-2.5 bg-slate-900/40 border border-white/15 rounded-xl font-mono text-xl font-black text-indigo-200 shadow-inner">
                      {playgroundHour < 10 ? '0' + playgroundHour : playgroundHour}
                      :{playgroundMinute < 10 ? '0' + playgroundMinute : playgroundMinute}
                    </div>
                    <button
                      onClick={playPlaygroundTTS}
                      className="p-3 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                      title="Listen audio in Spanish"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Right Side: Translation and Interactive Sliders */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-6 md:col-span-7">
                  
                  {/* Spanish Translation Box */}
                  <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-5 space-y-2 relative overflow-hidden">
                    <span className="text-[10px] uppercase font-black tracking-widest text-indigo-300 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                      Իսպաներեն
                    </span>
                    <h4 className="text-2xl font-extrabold text-white tracking-tight leading-normal pt-1">
                      {currentPlaygroundCalculations.spanish}
                    </h4>
                    <p className="text-xs text-slate-300 italic mt-1 leading-relaxed">
                      {currentPlaygroundCalculations.explanationArm}
                    </p>
                  </div>

                  {/* Manual Sliders & Fine Tuning */}
                  <div className="space-y-4">
                    {/* Hour adjustment */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-black text-slate-400">
                        <span>ԺԱՄ (1 - 12)</span>
                        <span className="text-indigo-300 font-bold">{playgroundHour}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            playSound('click');
                            setPlaygroundHour((prev) => (prev === 1 ? 12 : prev - 1));
                          }}
                          className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 rounded-lg border border-white/10 text-slate-300 transition-all"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          type="range"
                          min="1"
                          max="12"
                          value={playgroundHour}
                          onChange={(e) => {
                            playSound('click');
                            setPlaygroundHour(parseInt(e.target.value));
                          }}
                          className="w-full accent-indigo-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                        />
                        <button
                          onClick={() => {
                            playSound('click');
                            setPlaygroundHour((prev) => (prev === 12 ? 1 : prev + 1));
                          }}
                          className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 rounded-lg border border-white/10 text-slate-300 transition-all"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Minute adjustment */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-black text-slate-400">
                        <span>ՐՈՊԵ (0 - 59)</span>
                        <span className="text-blue-300 font-bold">{playgroundMinute}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            playSound('click');
                            setPlaygroundMinute((prev) => (prev === 0 ? 59 : prev - 1));
                          }}
                          className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 rounded-lg border border-white/10 text-slate-300 transition-all"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="59"
                          value={playgroundMinute}
                          onChange={(e) => {
                            playSound('click');
                            setPlaygroundMinute(parseInt(e.target.value));
                          }}
                          className="w-full accent-blue-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                        />
                        <button
                          onClick={() => {
                            playSound('click');
                            setPlaygroundMinute((prev) => (prev === 59 ? 0 : prev + 1));
                          }}
                          className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 rounded-lg border border-white/10 text-slate-300 transition-all"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quick presets list */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block">Արագ Նախակայումներ</span>
                    <div className="flex flex-wrap gap-1.5">
                      {timePresets.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            playSound('click');
                            setPlaygroundHour(preset.h);
                            setPlaygroundMinute(preset.m);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black border transition-all ${
                            playgroundHour === preset.h && playgroundMinute === preset.m
                              ? 'bg-indigo-500 text-white border-indigo-500 shadow-md'
                              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}


          {/* ==================== THEORY & DICTIONARY REFERENCE ==================== */}
          {currentTab === 'theory' && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Back & Sub-tab selectors */}
              <div className="flex flex-col sm:flex-row gap-3 justify-between sm:items-center">
                <button
                  onClick={handleBackToMenu}
                  className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white font-semibold bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors shadow-sm self-start"
                >
                  <ArrowLeft className="w-4 h-4" /> Գլխավոր Մենյու
                </button>
                
                {/* Segmented control in frosted style */}
                <div className="bg-white/5 border border-white/10 p-1 rounded-xl flex gap-1 self-stretch sm:self-auto">
                  <button
                    onClick={() => { playSound('click'); setTheorySubtab('numbers'); }}
                    className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                      theorySubtab === 'numbers' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Թվեր (1-200)
                  </button>
                  <button
                    onClick={() => { playSound('click'); setTheorySubtab('time'); }}
                    className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                      theorySubtab === 'time' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Ժամ ու Ժամանակ
                  </button>
                </div>
              </div>

              {/* Theory Content Sheet */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
                {theorySubtab === 'numbers' ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-extrabold text-white">Իսպաներեն Թվերի Կառուցման Կանոնները</h3>
                      <p className="text-slate-300 text-xs mt-1">
                        Հեշտությամբ հասկացեք տասնավորների, միավորների և հարյուրավորների համակցությունը:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SPANISH_NUMBERS_THEORY.map((section, idx) => (
                        <div key={idx} className="border border-white/10 rounded-xl p-4 bg-white/5 space-y-3">
                          <div>
                            <h4 className="text-xs font-black text-indigo-200 bg-indigo-500/20 px-2.5 py-1 rounded-md inline-block border border-indigo-500/30">
                              {section.title}
                            </h4>
                            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                              {section.content}
                            </p>
                          </div>
                          
                          <div className="bg-slate-950/40 border border-white/5 rounded-lg p-3 max-h-40 overflow-y-auto space-y-1">
                            {section.list.map((item, itemIdx) => {
                              const [numPart, spanishPart] = item.split(': ');
                              return (
                                <div key={itemIdx} className="flex justify-between items-center text-xs border-b border-white/5 pb-1 last:border-0 last:pb-0">
                                  <span className="font-bold text-slate-400">{numPart}:</span>
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-extrabold text-indigo-100">{spanishPart}</span>
                                    {spanishPart && (
                                      <button
                                        onClick={() => speakSpanish(spanishPart)}
                                        className="p-1 rounded-md hover:bg-white/10 text-slate-400 hover:text-indigo-300 transition-colors"
                                        title="Click to hear pronunciation"
                                      >
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-extrabold text-white">Ինչպես ասել Ժամը իսպաներենում</h3>
                      <p className="text-slate-300 text-xs mt-1">
                        Ուսումնասիրեք հիմնական կանոնները, եզակի և հոգնակի բայաձևերը, րոպեների հանումն ու ավելացումը:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SPANISH_TIME_THEORY.map((section, idx) => (
                        <div key={idx} className="border border-white/10 rounded-xl p-4 bg-white/5 space-y-3">
                          <div>
                            <h4 className="text-xs font-black text-blue-200 bg-blue-500/20 px-2.5 py-1 rounded-md inline-block border border-blue-500/30">
                              {section.title}
                            </h4>
                            <p className="text-xs text-slate-300 mt-2 leading-relaxed font-semibold">
                              {section.content}
                            </p>
                          </div>
                          
                          <div className="bg-slate-950/40 border border-white/5 rounded-lg p-3 space-y-1.5">
                            {section.list.map((item, itemIdx) => {
                              const parts = item.split(' - ');
                              const displayItem = parts[1] || parts[0];
                              const titleItem = parts[1] ? parts[0] : '';
                              return (
                                <div key={itemIdx} className="flex justify-between items-center text-xs">
                                  {titleItem && <span className="text-slate-400 font-bold">{titleItem}:</span>}
                                  <div className="flex items-center gap-1.5 ml-auto">
                                    <span className="font-extrabold text-indigo-100">{displayItem}</span>
                                    <button
                                      onClick={() => speakSpanish(displayItem)}
                                      className="p-1 rounded-md hover:bg-white/10 text-slate-400 hover:text-indigo-300 transition-colors"
                                      title="Click to hear pronunciation"
                                    >
                                      <Volume2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* --- Footer Signature in Frosted Style --- */}
      <footer className="bg-white/5 backdrop-blur-md border-t border-white/10 py-4 px-6 text-center text-xs text-slate-300 font-semibold shadow-lg">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Իսպաներեն Թվեր (1-200) և Ժամացույցի ուսուցման ծրագիր</span>
          <span className="flex items-center gap-1">
            <span>© {new Date().getFullYear()}</span>
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
            <span>Մշակված է հայ ուսանողների համար</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
