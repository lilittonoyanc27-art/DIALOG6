import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Compass, 
  Candy, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight, 
  RotateCcw,
  BookOpen,
  Play,
  User,
  Map as MapIcon,
  Building2,
  ArrowRight,
  ArrowLeft,
  School
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data ---

const DIALOGUE = [
  {
    speaker: "Զբոսաշրջիկ (A)",
    spanish: "¡Perdón! ¿Sabes dónde está el museo?",
    armenian: "Ներեցեք, գիտե՞ք որտեղ է թանգարանը:",
    icon: "📸"
  },
  {
    speaker: "Անցորդ (B)",
    spanish: "Sí, claro. No está lejos.",
    armenian: "Այո, իհարկե: Հեռու չէ:",
    icon: "🚶‍♂️"
  },
  {
    speaker: "Զբոսաշրջիկ (A)",
    spanish: "¿Cómo llego?",
    armenian: "Ինչպե՞ս հասնեմ:",
    icon: "📸"
  },
  {
    speaker: "Անցորդ (B)",
    spanish: "Mira, sigue todo recto por esta calle hasta el semáforo.",
    armenian: "Նայիր, շարունակիր ամբողջն ուղիղ այս փողոցով մինչև լուսացույցը:",
    icon: "🚶‍♂️"
  },
  {
    speaker: "Զբոսաշրջիկ (A)",
    spanish: "¿Y después?",
    armenian: "Իսկ հետո՞:",
    icon: "📸"
  },
  {
    speaker: "Անցորդ (B)",
    spanish: "En el semáforo, gira a la derecha. Camina un poco más y verás un banco a la izquierda.",
    armenian: "Լուսացույցի մոտ թեքվիր աջ: Քայլիր մի փոքր և ձախ կողմում կտեսնես բանկը:",
    icon: "🚶‍♂️"
  },
  {
    speaker: "Զբոսաշրջիկ (A)",
    spanish: "¿El museo está cerca del banco?",
    armenian: "Թանգարանը բանկի մո՞տ է:",
    icon: "📸"
  },
  {
    speaker: "Անցորդ (B)",
    spanish: "Sí, el museo está justo en frente del banco, en el centro de la plaza.",
    armenian: "Այո, թանգարանը հենց բանկի դիմացն է, հրապարակի կենտրոնում:",
    icon: "🚶‍♂️"
  },
  {
    speaker: "Զբոսաշրջիկ (A)",
    spanish: "¡Muchas gracias!",
    armenian: "Շատ շնորհակալություն:",
    icon: "📸"
  },
  {
    speaker: "Անցորդ (B)",
    spanish: "¡De nada! ¡Hasta luego!",
    armenian: "Խնդրեմ: Առայժմ:",
    icon: "🚶‍♂️"
  }
];

const USEFUL_WORDS = [
  { sp: "¿Cómo llego?", am: "Ինչպե՞ս հասնեմ" },
  { sp: "Justo en frente", am: "Հենց դիմացը" },
  { sp: "No está lejos", am: "Հեռու չէ" },
  { sp: "Cerca de", am: "Մոտիկ" }
];

const GAME_LEVELS = [
  {
    question: "¿_____ llego al museo?",
    options: ["Cómo", "Dónde", "Qué"],
    answer: "Cómo",
    hint: "Ինչպե՞ս հասնեմ"
  },
  {
    question: "Sigue todo _____ por esta calle.",
    options: ["recto", "derecha", "lejos"],
    answer: "recto",
    hint: "Ուղիղ"
  },
  {
    question: "En el semáforo, gira a la _____.",
    options: ["derecha", "banco", "recto"],
    answer: "derecha",
    hint: "Աջ"
  },
  {
    question: "El museo está justo en _____ del banco.",
    options: ["frente", "cerca", "lejos"],
    answer: "frente",
    hint: "Դիմացը"
  },
  {
    question: "No está _____, está cerca.",
    options: ["lejos", "recto", "derecha"],
    answer: "lejos",
    hint: "Հեռու"
  }
];

const MATCHING_WORDS = [
  { am: "Թանգարան", sp: "Museo" },
  { am: "Լուսացույց", sp: "Semáforo" },
  { am: "Բանկ", sp: "Banco" },
  { am: "Աջ", sp: "Derecha" },
  { am: "Ձախ", sp: "Izquierda" },
  { am: "Ուղիղ", sp: "Recto" },
  { am: "Հեռու", sp: "Lejos" },
  { am: "Մոտիկ", sp: "Cerca" }
];

// --- Main Component ---

export default function MuseumDialogueApp() {
  const [view, setView] = useState<'intro' | 'dialogue' | 'game1' | 'game2' | 'result'>('intro');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [candies, setCandies] = useState(0);
  const [penalty, setPenalty] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  
  // Game 2 State
  const [selectedAm, setSelectedAm] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [shuffledSp, setShuffledSp] = useState<string[]>([]);

  const startMatchingGame = () => {
    setShuffledSp([...MATCHING_WORDS.map(w => w.sp)].sort(() => Math.random() - 0.5));
    setView('game2');
    setMatchedPairs([]);
    setSelectedAm(null);
  };

  const handleAnswer = (option: string) => {
    if (feedback) return;

    if (option === GAME_LEVELS[currentLevel].answer) {
      setFeedback('correct');
      setCandies(prev => prev + 1);
      setTimeout(() => {
        if (currentLevel < GAME_LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setFeedback(null);
        } else {
          setFeedback(null);
          startMatchingGame();
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      setPenalty(true);
      setTimeout(() => {
        setFeedback(null);
        setPenalty(false);
      }, 2500);
    }
  };

  const handleMatch = (sp: string) => {
    if (!selectedAm || feedback) return;

    const correctSp = MATCHING_WORDS.find(w => w.am === selectedAm)?.sp;

    if (sp === correctSp) {
      setFeedback('correct');
      setCandies(prev => prev + 1);
      setMatchedPairs(prev => [...prev, sp]);
      setSelectedAm(null);
      
      if (matchedPairs.length + 1 === MATCHING_WORDS.length) {
        setTimeout(() => {
          setView('result');
          setFeedback(null);
        }, 1500);
      } else {
        setTimeout(() => setFeedback(null), 1000);
      }
    } else {
      setFeedback('wrong');
      setPenalty(true);
      setTimeout(() => {
        setFeedback(null);
        setPenalty(false);
        setSelectedAm(null);
      }, 2500);
    }
  };

  const reset = () => {
    setView('intro');
    setCurrentLevel(0);
    setCandies(0);
    setPenalty(false);
    setFeedback(null);
    setMatchedPairs([]);
    setSelectedAm(null);
  };

  return (
    <div className="min-h-screen bg-amber-50 font-sans text-slate-900 selection:bg-orange-200">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl shadow-sm border-b-4 border-orange-500">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Navigation className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-orange-600 uppercase">¿CÓMO LLEGO?</h1>
              <p className="text-xs font-bold text-amber-500 uppercase tracking-widest">Ինչպե՞ս հասնել թանգարան</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-amber-100 px-4 py-2 rounded-full border-2 border-amber-200">
            <Candy className="w-5 h-5 text-red-500 fill-red-500" />
            <span className="text-lg font-black text-amber-700">{candies}</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 p-1 rounded-[40px] shadow-2xl">
                <div className="bg-white rounded-[38px] p-8 md:p-12 text-center space-y-8">
                  <div className="flex justify-center gap-4">
                    <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center text-5xl shadow-inner">📸</div>
                    <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center text-5xl shadow-inner">🚶‍♂️</div>
                  </div>
                  
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none">
                      ՃԱՆԱՊԱՐՀ ԴԵՊԻ <br/> <span className="text-orange-500 italic">ԹԱՆԳԱՐԱՆ</span>
                    </h2>
                    <p className="text-slate-500 font-medium max-w-md mx-auto">
                      Սովորիր իսպաներենով հարցնել ճանապարհը և օգնիր զբոսաշրջիկին հասնել թանգարան:
                    </p>
                  </div>

                  <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
                    <button 
                      onClick={() => setView('dialogue')}
                      className="bg-orange-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-3 shadow-xl shadow-orange-200"
                    >
                      <BookOpen className="w-6 h-6" /> ԿԱՐԴԱԼ ԴԻԱԼՈԳԸ
                    </button>
                    <button 
                      onClick={() => setView('game1')}
                      className="bg-red-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-red-600 transition-all flex items-center justify-center gap-3 shadow-xl shadow-red-200"
                    >
                      <Play className="w-6 h-6" /> ՍԿՍԵԼ ԽԱՂԸ (2 ՓՈՒԼ)
                    </button>
                  </div>
                </div>
              </div>

              {/* Useful Words */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {USEFUL_WORDS.map((word, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border-2 border-amber-100 shadow-sm text-center">
                    <p className="text-orange-600 font-black text-sm">{word.sp}</p>
                    <p className="text-slate-400 text-[10px] font-bold uppercase">{word.am}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'dialogue' && (
            <motion.div 
              key="dialogue"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-[40px] p-6 md:p-10 shadow-xl border-t-8 border-orange-500">
                <div className="flex items-center justify-between mb-8 border-b-2 border-amber-50 pb-4">
                  <h2 className="text-2xl font-black text-slate-800 uppercase italic">ԵՐԿԽՈՍՈՒԹՅՈՒՆ</h2>
                  <button onClick={() => setView('game1')} className="text-orange-500 font-black text-sm hover:underline">ԽԱՂԱԼ →</button>
                </div>

                <div className="space-y-6">
                  {DIALOGUE.map((line, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex gap-4 ${line.speaker.includes('B') ? 'flex-row-reverse' : ''}`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md shrink-0 ${line.speaker.includes('B') ? 'bg-orange-100' : 'bg-amber-100'}`}>
                        {line.icon}
                      </div>
                      <div className={`p-4 rounded-3xl max-w-[80%] ${line.speaker.includes('B') ? 'bg-orange-50 rounded-tr-none' : 'bg-amber-50 rounded-tl-none'}`}>
                        <p className="text-[10px] font-black text-orange-600 mb-1 uppercase tracking-widest">{line.speaker}</p>
                        <p className="text-lg font-bold text-slate-800 leading-tight">{line.spanish}</p>
                        <p className="text-sm text-slate-500 italic mt-1">({line.armenian})</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'game1' && (
            <motion.div 
              key="game1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              {/* Penalty Overlay */}
              <AnimatePresence>
                {penalty && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-red-600/95 rounded-[40px] flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div 
                      animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                      className="text-9xl mb-8"
                    >
                      👩‍🏫
                    </motion.div>
                    <h2 className="text-6xl font-black text-white mb-4 italic uppercase tracking-tighter">ԱՓՏ ԲԱՑ!</h2>
                    <div className="w-32 h-4 bg-amber-900 rounded-full shadow-2xl mb-8" /> {/* The Stick */}
                    <p className="text-white text-xl font-bold opacity-80">Սխալ պատասխան: Ուսուցչուհին զայրացած է:</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border-b-8 border-red-500 relative overflow-hidden">
                {/* Progress */}
                <div className="absolute top-0 left-0 w-full h-2 bg-amber-50">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentLevel + 1) / GAME_LEVELS.length) * 100}%` }}
                    className="h-full bg-orange-500"
                  />
                </div>

                <div className="flex flex-col items-center gap-12 pt-4">
                  <div className="text-center space-y-4">
                    <div className="inline-block px-4 py-1 bg-amber-100 rounded-full text-[10px] font-black text-amber-600 uppercase tracking-widest">
                      ՓՈՒԼ 1 • ՄԱԿԱՐԴԱԿ {currentLevel + 1} / {GAME_LEVELS.length}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-800 leading-tight">
                      {GAME_LEVELS[currentLevel].question}
                    </h2>
                    <p className="text-orange-500 font-bold italic">({GAME_LEVELS[currentLevel].hint})</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    {GAME_LEVELS[currentLevel].options.map((opt) => (
                      <motion.button
                        key={opt}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(opt)}
                        className={`p-6 rounded-2xl font-black text-xl transition-all border-2 ${
                          feedback === 'correct' && opt === GAME_LEVELS[currentLevel].answer
                            ? 'bg-green-500 border-green-400 text-white shadow-lg shadow-green-200'
                            : feedback === 'wrong' && opt === opt // Just to keep it simple
                              ? 'bg-white border-amber-100 text-slate-700'
                              : 'bg-white border-amber-100 text-slate-700 hover:border-orange-500 hover:text-orange-600 shadow-sm'
                        }`}
                      >
                        {opt}
                      </motion.button>
                    ))}
                  </div>

                  {/* Visual Feedback */}
                  <div className="h-12 flex items-center justify-center">
                    {feedback === 'correct' && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-2 text-green-600 font-black uppercase italic"
                      >
                        <CheckCircle2 className="w-6 h-6" /> ՃԻՇՏ Է! +1 🍬
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'game2' && (
            <motion.div 
              key="game2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              {/* Penalty Overlay */}
              <AnimatePresence>
                {penalty && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-red-600/95 rounded-[40px] flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div 
                      animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                      className="text-9xl mb-8"
                    >
                      👩‍🏫
                    </motion.div>
                    <h2 className="text-6xl font-black text-white mb-4 italic uppercase tracking-tighter">ԱՓՏ ԲԱՑ!</h2>
                    <div className="w-32 h-4 bg-amber-900 rounded-full shadow-2xl mb-8" />
                    <p className="text-white text-xl font-bold opacity-80">Սխալ թարգմանություն: Ուսուցչուհին զայրացած է:</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border-b-8 border-orange-500 relative overflow-hidden">
                <div className="flex flex-col items-center gap-8">
                  <div className="text-center space-y-2">
                    <div className="inline-block px-4 py-1 bg-amber-100 rounded-full text-[10px] font-black text-amber-600 uppercase tracking-widest">
                      ՓՈՒԼ 2 • ԲԱՌԵՐԻ ՀԱՄԱՊԱՏԱՍԽԱՆՈՒՄ
                    </div>
                    <h2 className="text-3xl font-black text-slate-800">Գտիր ճիշտ թարգմանությունը</h2>
                    <p className="text-slate-400 text-sm">Ընտրիր հայերեն բառը, ապա դրա իսպաներեն թարգմանությունը:</p>
                  </div>

                  <div className="grid grid-cols-2 gap-8 w-full">
                    {/* Armenian Column */}
                    <div className="space-y-3">
                      <p className="text-center font-black text-xs text-slate-400 uppercase tracking-widest mb-4">ՀԱՅԵՐԵՆ</p>
                      {MATCHING_WORDS.map((word) => (
                        <button
                          key={word.am}
                          disabled={matchedPairs.includes(word.sp)}
                          onClick={() => setSelectedAm(word.am)}
                          className={`w-full p-4 rounded-xl font-bold text-sm transition-all border-2 text-left flex justify-between items-center ${
                            matchedPairs.includes(word.sp)
                              ? 'bg-green-50 border-green-200 text-green-600 opacity-50'
                              : selectedAm === word.am
                                ? 'bg-orange-500 border-orange-400 text-white shadow-md'
                                : 'bg-white border-amber-100 text-slate-700 hover:border-orange-300'
                          }`}
                        >
                          {word.am}
                          {matchedPairs.includes(word.sp) && <CheckCircle2 className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>

                    {/* Spanish Column */}
                    <div className="space-y-3">
                      <p className="text-center font-black text-xs text-slate-400 uppercase tracking-widest mb-4">ESPAÑOL</p>
                      {shuffledSp.map((sp) => (
                        <button
                          key={sp}
                          disabled={matchedPairs.includes(sp) || !selectedAm}
                          onClick={() => handleMatch(sp)}
                          className={`w-full p-4 rounded-xl font-bold text-sm transition-all border-2 text-left flex justify-between items-center ${
                            matchedPairs.includes(sp)
                              ? 'bg-green-50 border-green-200 text-green-600 opacity-50'
                              : !selectedAm
                                ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                                : 'bg-white border-amber-100 text-slate-700 hover:border-orange-300'
                          }`}
                        >
                          {sp}
                          {matchedPairs.includes(sp) && <CheckCircle2 className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Visual Feedback */}
                  <div className="h-12 flex items-center justify-center">
                    {feedback === 'correct' && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-2 text-green-600 font-black uppercase italic"
                      >
                        <CheckCircle2 className="w-6 h-6" /> ՃԻՇՏ Է! +1 🍬
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-12"
            >
              <div className="relative inline-block">
                <div className="w-48 h-48 bg-yellow-400 rounded-[40px] flex items-center justify-center shadow-2xl rotate-6 border-8 border-white">
                  <Candy className="w-24 h-24 text-red-500 fill-red-500" />
                </div>
                <div className="absolute -top-4 -right-4 bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl shadow-lg border-4 border-white">
                  {candies}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter">ՀՐԱՇԱԼԻ Է!</h2>
                <p className="text-xl font-bold text-slate-500 max-w-md mx-auto">
                  Դուք հաջողությամբ հասաք թանգարան և հավաքեցիք {candies} կոնֆետ:
                </p>
              </div>

              <button 
                onClick={reset}
                className="bg-orange-500 text-white px-16 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-4 mx-auto border-b-8 border-orange-700"
              >
                <RotateCcw className="w-8 h-8" /> ԿՐԿՆԵԼ
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-16 py-12 text-center border-t border-amber-200">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white rounded-full border-2 border-amber-100 shadow-sm">
            <Compass className="w-5 h-5 text-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-600">
              SPANISH LEARNING • MUSEUM QUEST
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
