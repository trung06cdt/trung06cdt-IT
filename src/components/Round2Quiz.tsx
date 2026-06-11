import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, Eye, EyeOff, HelpCircle, Play, Pause, RotateCcw, AlertTriangle, ChevronLeft, ChevronRight, Save, ShieldAlert } from 'lucide-react';
import { Team, Question } from '../types';
import { getQuestionSet } from '../data/questions';
import { playSound } from '../utils/audio';

interface Round2QuizProps {
  teams: Team[];
  activeTeamId: string;
  onSelectTeam: (id: string) => void;
  onSaveScore: (teamId: string, scores: { round2: number }) => void;
  selectedSet: number;
  setSelectedSet: (setNum: number) => void;
  choices: Record<number, 'A' | 'B' | 'C' | 'D'>;
  setChoices: React.Dispatch<React.SetStateAction<Record<number, 'A' | 'B' | 'C' | 'D'>>>;
  currentIdx: number;
  setCurrentIdx: (idx: number) => void;
  showAnswer: boolean;
  setShowAnswer: (show: boolean) => void;
  timeLeft: number;
  setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
  isRunning: boolean;
  setIsRunning: (run: boolean) => void;
  quizRevealed: boolean;
  setQuizRevealed: (revealed: boolean) => void;
}

export default function Round2Quiz({
  teams,
  activeTeamId,
  onSelectTeam,
  onSaveScore,
  selectedSet,
  setSelectedSet,
  choices,
  setChoices,
  currentIdx,
  setCurrentIdx,
  showAnswer,
  setShowAnswer,
  timeLeft,
  setTimeLeft,
  isRunning,
  setIsRunning,
  quizRevealed,
  setQuizRevealed,
}: Round2QuizProps) {
  
  const [successMsg, setSuccessMsg] = useState('');

  const activeTeam = teams.find(t => t.id === activeTeamId);
  const questions = getQuestionSet(selectedSet);
  const activeQ = questions[currentIdx];

  // Shuffled sets used by other teams
  const usedSets = teams
    .filter(t => t.id !== activeTeamId && t.currentSetId !== undefined)
    .map(t => t.currentSetId as number);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(180);
    setChoices({});
    setCurrentIdx(0);
    setShowAnswer(false);
  };

  const changeQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setShowAnswer(false);
  };

  const selectOption = (opt: 'A' | 'B' | 'C' | 'D') => {
    setChoices(prev => ({
      ...prev,
      [currentIdx]: opt
    }));
    playSound.tick();
  };

  const countCorrectAnswers = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (choices[idx] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const calculateScore = () => {
    return countCorrectAnswers() * 4; // 4 points per correct answer, max 20
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveScore = () => {
    if (!activeTeamId) return;
    const finalScore = calculateScore();
    onSaveScore(activeTeamId, { round2: finalScore });
    
    // Save chosen set to team's record
    activeTeam && (activeTeam.currentSetId = selectedSet);
    
    setSuccessMsg(`Lưu điểm thành công cho ${activeTeam?.name}: ${finalScore}đ (${countCorrectAnswers()}/5 câu đúng)!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800 font-serif">
      
      {/* 30 SETS SELECTION GRID SECTION (WHEN NOT REVEALED) */}
      {!quizRevealed ? (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-150 space-y-6">
          <div className="border-b pb-4 border-slate-100">
            <h3 className="text-xl font-extrabold text-[#d92222] uppercase tracking-wide flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" />
              CHỌN BỘ ĐỀ TRẮC NGHIỆM BAN TỔ CHỨC
            </h3>
            <p className="text-xs text-slate-500 mt-1 font-sans">
              Hệ thống cung cấp <strong>30 bộ đề ngẫu nhiên không trùng lặp câu hỏi</strong>. Ban tổ chức chọn một bộ đề tương ứng cho chi bộ chuẩn bị thực hiện phần thi trắc nghiệm.
            </p>
          </div>

          {!activeTeamId ? (
            <div className="py-10 text-center text-slate-400 text-sm font-sans italic border border-dashed border-slate-200 rounded-xl">
              Vui lòng chọn một Đội thi ở cột danh sách bên trái trước khi bốc thăm bộ đề.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="bg-red-50/50 p-4 rounded-xl border border-red-100 flex items-center justify-between">
                <span className="text-sm font-sans shrink-0">
                  Đang thực hiện chọn đề cho: <strong className="text-red-950 text-base">{activeTeam?.name}</strong>
                </span>
                <span className="text-xs bg-[#d92222] text-white px-2.5 py-1 rounded-full font-bold font-sans">
                  Bộ đề đã bốc thăm sẽ lưu vào hồ sơ đội thi
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-3">
                {Array.from({ length: 30 }, (_, i) => {
                  const setNum = i + 1;
                  const isSelected = selectedSet === setNum;
                  const isUsed = usedSets.includes(setNum);
                  const usedByTeam = teams.find(t => t.currentSetId === setNum);

                  return (
                    <button
                      key={setNum}
                      onClick={() => {
                        setSelectedSet(setNum);
                      }}
                      className={`relative p-3.5 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer select-none pb-6 ${
                        isSelected
                          ? 'bg-amber-400 border-amber-500 text-red-950 scale-105 shadow-md font-sans font-bold'
                          : isUsed
                          ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50 font-sans cursor-not-allowed shadow-inner'
                          : 'bg-red-50 hover:bg-red-100/80 border-red-100 text-red-800 hover:scale-105 font-sans font-semibold'
                      }`}
                      disabled={isUsed && !isSelected}
                    >
                      <span className="text-[9px] uppercase block tracking-wider opacity-75">Đề số</span>
                      <span className="text-xl font-black font-mono leading-none">{setNum}</span>
                      {isUsed && usedByTeam && (
                        <span className="absolute bottom-0.5 left-0 text-[7px] font-sans text-center px-1 truncate w-full font-bold italic text-red-850/80 bg-slate-200/40 rounded-b-xl py-0.5">
                          {usedByTeam.name.replace('Chi bộ ', '')} chọn
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedSet && (
                <div className="flex flex-col items-center justify-center pt-6 pb-2 animate-fade-in font-sans">
                  <p className="text-sm text-slate-600 mb-3 block">
                    Đơn vị lựa chọn: <strong className="text-slate-900">{activeTeam?.name}</strong> • Mã đề đang chọn: <strong className="text-red-600 text-base">Hộp số {selectedSet}</strong>
                  </p>
                  <button
                    onClick={() => {
                      setQuizRevealed(true);
                      playSound.fanfare();
                      // Save chosen set index back to the team
                      onSaveScore(activeTeamId, { round2: activeTeam?.scores.round2 || 0 });
                    }}
                    className="px-8 py-3 bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 font-black text-white rounded-xl text-sm uppercase shadow-lg shadow-red-100 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-5 h-5 text-white animate-pulse" />
                    Xác nhận mở đề thi trắc nghiệm số {selectedSet}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* ACTIVE QUIZZING WORKSPACE SCREEN */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Side: Question display, options, navigation */}
          <div className="lg:col-span-8 space-y-4">
            
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-150 space-y-6">
              
              {/* Question Header */}
              <div className="flex justify-between items-center border-b pb-4 border-slate-100 font-sans">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-red-100 text-[#d92222] rounded-lg">
                    <HelpCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-bold text-red-950 text-sm">Câu Hỏi Trắc Nghiệm Lựa Chọn</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Bộ Đề {selectedSet} • Câu {currentIdx + 1} / 5</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuizRevealed(false)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all border border-slate-200 cursor-pointer"
                  >
                    Đổi Bộ Đề Khác
                  </button>

                  {/* Question Index Dots */}
                  <div className="flex items-center gap-1.5 ml-2">
                    {questions.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => changeQuestion(i)}
                        className={`w-9 h-9 rounded-lg font-bold text-sm transition-all flex items-center justify-center cursor-pointer border ${
                          currentIdx === i
                            ? 'bg-[#d92222] text-white border-red-600 shadow-md'
                            : choices[i] !== undefined
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Question Display */}
              {activeQ ? (
                <div className="space-y-6">
                  <p className="text-xl font-bold text-slate-900 leading-relaxed font-serif tracking-normal">
                    {activeQ.questionText}
                  </p>

                  {/* Grid of A, B, C, D Choice button cards */}
                  <div className="grid grid-cols-1 gap-3 font-sans">
                    {(Object.keys(activeQ.options) as Array<'A' | 'B' | 'C' | 'D'>).map((key) => {
                      const optText = activeQ.options[key];
                      const isSelected = choices[currentIdx] === key;
                      const isCorrectAnswer = activeQ.correctAnswer === key;
                      
                      let cardStyle = "border-slate-200 hover:bg-slate-50 hover:border-slate-300";
                      let checkedCircleStyle = "border-slate-300 text-transparent";

                      if (isSelected) {
                        cardStyle = "bg-red-50 border-[#d92222] text-red-950 font-bold shadow-sm shadow-red-100";
                        checkedCircleStyle = "bg-[#d92222] text-white border-red-700";
                      }

                      if (showAnswer) {
                        if (isCorrectAnswer) {
                          cardStyle = "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold";
                          checkedCircleStyle = "bg-emerald-500 text-white border-emerald-500";
                        } else if (isSelected) {
                          cardStyle = "bg-rose-50 border-rose-400 text-rose-950 line-through opacity-70";
                          checkedCircleStyle = "bg-rose-500 text-white border-rose-500";
                        }
                      }

                      return (
                        <button
                          key={key}
                          onClick={() => selectOption(key)}
                          disabled={!activeTeamId}
                          className={`w-full p-4 rounded-xl text-left border flex items-start gap-3 transition-all cursor-pointer ${cardStyle}`}
                        >
                          <span className={`w-6 h-6 rounded-full border text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${checkedCircleStyle}`}>
                            {key}
                          </span>
                          <span className="text-sm leading-relaxed">{optText}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* MC Tools Actions (Show/Hide Answer) */}
                  <div className="flex gap-3 justify-between items-center pt-3 border-t border-slate-100 font-sans">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowAnswer(!showAnswer)}
                        disabled={!activeTeamId}
                        className="flex items-center gap-1.5 px-4.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer border border-slate-200"
                      >
                        {showAnswer ? <EyeOff className="w-4 h-4 text-slate-500" /> : <Eye className="w-4 h-4 text-slate-500" />}
                        {showAnswer ? 'Ẩn đáp án' : 'Hiện đáp án'}
                      </button>
                      {showAnswer && (
                        <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold bg-emerald-50 px-3 py-1 rounded border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4" />
                          Đáp án đúng: {activeQ.correctAnswer}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => changeQuestion(Math.max(0, currentIdx - 1))}
                        disabled={currentIdx === 0}
                        className="p-2 hover:bg-slate-100 disabled:opacity-40 rounded-lg border border-slate-200 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => changeQuestion(Math.min(4, currentIdx + 1))}
                        disabled={currentIdx === 4}
                        className="p-2 hover:bg-slate-100 disabled:opacity-40 rounded-lg border border-slate-200 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="py-12 text-center text-slate-400 text-sm italic font-sans">
                  Chưa nạp được danh mục câu hỏi cho bộ đề này.
                </div>
              )}

            </div>

          </div>

          {/* Right Side: LED central timer stopwatch and score logging */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* LED Stopwatch panel */}
            <div className="bg-slate-950 text-slate-200 p-6 rounded-2xl shadow-lg border border-slate-800 text-center relative overflow-hidden flex flex-col justify-between items-center min-h-[220px]">
              <div className="absolute inset-0 bg-slate-900 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1rem_1rem]" />
              
              <div className="relative z-10 w-full flex justify-between items-center text-[10px] tracking-wider text-slate-500 font-mono border-b border-slate-900 pb-2.5">
                <span>Hết giờ: Vòng 2</span>
                <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
              </div>

              <div className="relative z-10 py-2">
                <span className={`text-6xl font-black font-mono tracking-widest leading-none drop-shadow-md select-none ${
                  timeLeft <= 10 && isRunning ? 'text-rose-500 animate-pulse' : timeLeft <= 30 ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {formatTime(timeLeft)}
                </span>
              </div>

              <div className="relative z-10 flex gap-2.5 w-full justify-center">
                <button
                  onClick={handleStartPause}
                  disabled={!activeTeamId}
                  className={`flex-1 flex items-center justify-center gap-1 py-22.5 text-xs rounded-lg font-bold cursor-pointer transition-all ${
                    !activeTeamId ? 'bg-slate-800 text-slate-600 cursor-not-allowed' :
                    isRunning ? 'bg-yellow-500 hover:bg-yellow-600 text-yellow-950' : 'bg-emerald-500 hover:bg-emerald-600 text-emerald-950'
                  }`}
                >
                  {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isRunning ? 'Tạm dừng' : 'Tính giờ'}
                </button>
                <button
                  onClick={handleReset}
                  disabled={!activeTeamId}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold transition-all border border-slate-700 cursor-pointer disabled:opacity-40"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Score Logs (Shared Section) */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200/80 space-y-4">
              <h5 className="font-bold text-[#d92222] flex items-center gap-1 font-serif text-base">
                <Award className="w-5 h-5 font-bold" />
                ĐIỂM SỐ VÒNG THI TRẮC NGHIỆM
              </h5>

              <div className="space-y-3.5">
                <div className="bg-gradient-to-r from-red-50 to-amber-50 p-3.5 rounded-lg border border-red-100/60 space-y-1">
                  <span className="text-[10px] font-bold text-red-800 uppercase tracking-widest block font-sans">Đơn vị đang thi đấu</span>
                  <div className="text-sm font-extrabold text-[#d92222] font-serif leading-tight">
                    {activeTeam ? activeTeam.name : 'CHƯA CHỌN ĐỘI THI'}
                  </div>
                  {activeTeam && (
                    <span className="text-xs text-slate-500 block font-medium mt-0.5">
                      Thí sinh đại diện: <strong className="font-semibold text-slate-800">{activeTeam.representative}</strong>
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center text-xs text-slate-700 font-bold border-b pb-2 border-slate-100 font-serif">
                  <span>Số câu đã chọn đáp án:</span>
                  <span className="font-mono text-sm font-black text-slate-900">
                    {Object.keys(choices).length} / 5 câu
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-700 font-bold border-b pb-2 border-slate-100 font-serif">
                  <span>Số câu trả lời đúng:</span>
                  <span className="font-mono text-sm font-black text-emerald-700">
                    {countCorrectAnswers()} / 5 câu
                  </span>
                </div>

                <div className="flex justify-between items-center pt-2 font-serif">
                  <span className="text-sm font-black text-[#d92222]">TỔNG ĐIỂM ĐẠT ĐƯỢC:</span>
                  <span className="text-3xl font-black text-red-600 font-mono tracking-tight">
                    {calculateScore()}đ
                  </span>
                </div>

                {successMsg && (
                  <div className="p-2.5 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-100 font-bold text-center animate-pulse">
                    {successMsg}
                  </div>
                )}

                <button
                  onClick={handleSaveScore}
                  disabled={!activeTeamId}
                  className="w-full flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-slate-100 disabled:to-slate-100 disabled:text-slate-400 text-white font-extrabold rounded-lg text-xs transition-all shadow-md cursor-pointer uppercase tracking-wider"
                >
                  <Save className="w-4 h-4" />
                  Ghi Điểm Trắc Nghiệm
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Rules Footer panel */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 border-l-4 border-l-[#d92222] text-xs text-slate-600 flex gap-3 font-sans">
        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
        <p className="leading-relaxed">
          <strong>Lưu ý về thể lệ MC:</strong> Sau khi MC đọc xong câu hỏi và phương án, thí sinh quyết định nhanh phương án trả lời bằng cách bấm nút. Sau câu số 5, nếu đồng hồ vẫn chưa hết giờ, MC sẽ đọc lại cho thí sinh câu hỏi mà thí sinh bỏ qua trước đó hoặc có nguyện vọng thay đổi nếu chưa hết giờ. Khi đồng hồ báo hết giờ, kết quả của thí sinh tại giây kết thúc sẽ là kết quả cuối cùng.
        </p>
      </div>

    </div>
  );
}
