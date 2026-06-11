import React, { useState, useEffect } from 'react';
import { Award, BookOpen, Clock, Play, Pause, RotateCcw, ShieldCheck, Sparkles, AlertTriangle, Dice3, Save, MessageSquare, ShieldAlert } from 'lucide-react';
import { Team, Situation } from '../types';
import { getSituation } from '../data/situations';
import { playSound } from '../utils/audio';

interface Round3SituationsProps {
  teams: Team[];
  activeTeamId: string;
  onSelectTeam: (id: string) => void;
  onSaveScore: (teamId: string, scores: { round3: number; overtimeMinutes: number; deduction: number }) => void;
  selectedSitId: number;
  setSelectedSitId: (id: number) => void;
  timeLeft: number;
  setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
  isRunning: boolean;
  setIsRunning: (run: boolean) => void;
  overtimeSecs: number;
  setOvertimeSecs: React.Dispatch<React.SetStateAction<number>>;
  showAnswer: boolean;
  setShowAnswer: (show: boolean) => void;
  sitRevealed: boolean;
  setSitRevealed: (revealed: boolean) => void;
}

export default function Round3Situations({
  teams,
  activeTeamId,
  onSelectTeam,
  onSaveScore,
  selectedSitId,
  setSelectedSitId,
  timeLeft,
  setTimeLeft,
  isRunning,
  setIsRunning,
  overtimeSecs,
  setOvertimeSecs,
  showAnswer,
  setShowAnswer,
  sitRevealed,
  setSitRevealed,
}: Round3SituationsProps) {
  
  // Scores input
  const [contentScore, setContentScore] = useState<number>(40);
  const [presentationScore, setPresentationScore] = useState<number>(8);
  const [customDeduction, setCustomDeduction] = useState<number>(0);
  const [successMsg, setSuccessMsg] = useState('');

  const activeTeam = teams.find(t => t.id === activeTeamId);
  const activeSituation = getSituation(selectedSitId);

  // Situations used by other teams
  const usedSituations = teams
    .filter(t => t.id !== activeTeamId && t.currentSituationId !== undefined)
    .map(t => t.currentSituationId as number);

  // Sync suggestion with customDeduction
  // - Vượt đến 30 giây: trừ 1 điểm
  // - Vượt 30 giây đến 60 giây: trừ 3 điểm
  // - Vượt quá 60 giây: trừ 5 điểm
  const getProposeDeduction = () => {
    if (overtimeSecs <= 0) return 0;
    if (overtimeSecs <= 30) return 1;
    if (overtimeSecs <= 60) return 3;
    return 5;
  };

  useEffect(() => {
    const suggested = getProposeDeduction();
    setCustomDeduction(suggested);
  }, [overtimeSecs]);

  // Sync component scores state when team is swapped
  useEffect(() => {
    if (activeTeam) {
      setContentScore(activeTeam.scores.round3 > 10 ? Math.min(50, activeTeam.scores.round3) : 40);
      setPresentationScore(activeTeam.scores.round3 > 50 ? activeTeam.scores.round3 - 50 : 8);
      setCustomDeduction(activeTeam.scores.deduction);
      setSuccessMsg('');
    }
  }, [activeTeamId, activeTeam]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(300);
    setOvertimeSecs(0);
    setCustomDeduction(0);
    setShowAnswer(false);
  };

  const drawRandomSituation = () => {
    // Pick something unused if possible
    let available: number[] = [];
    for (let i = 1; i <= 40; i++) {
      if (!usedSituations.includes(i)) {
        available.push(i);
      }
    }
    if (available.length === 0) {
      available = Array.from({ length: 40 }, (_, i) => i + 1);
    }
    const rand = available[Math.floor(Math.random() * available.length)];
    setSelectedSitId(rand);
    playSound.fanfare();
    handleReset();
  };

  const handleSaveScore = () => {
    if (!activeTeamId) return;
    const finalRoundScore = Number(contentScore) + Number(presentationScore);
    onSaveScore(activeTeamId, {
      round3: finalRoundScore,
      overtimeMinutes: overtimeSecs,
      deduction: customDeduction
    });
    
    // Save chosen situation to team database
    activeTeam && (activeTeam.currentSituationId = selectedSitId);
    
    setSuccessMsg(`Đã ghi nhận điểm Vòng 3 cho ${activeTeam?.name}: ${finalRoundScore - customDeduction}đ (Điểm trừ: ${customDeduction}đ)!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const formatTimerString = () => {
    if (overtimeSecs > 0) {
      const mins = Math.floor(overtimeSecs / 60);
      const secs = overtimeSecs % 60;
      return `QUÁ GIỜ: -${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800 font-serif">

      {/* Control header & drawing section */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif text-red-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
            PHẦN THI 3: THUYẾT TRÌNH & XỬ LÝ TÌNH HUỐNG
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-sans">
            Thuyết trình tình huống trong <strong>05 phút</strong> (Nội dung: 50đ, Phong cách: 10đ. Tổng: 60đ). Điểm trừ vượt giờ tự động đề xuất.
          </p>
        </div>

        {/* Team and draw actions */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto font-sans">
          {/* Active Team */}
          <select
            value={activeTeamId}
            onChange={(e) => onSelectTeam(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-medium focus:ring-2 focus:ring-[#d92222] focus:outline-none w-full sm:w-52"
          >
            <option value="">-- Chọn đội thi --</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          {/* Draw Button */}
          <button
            onClick={drawRandomSituation}
            disabled={!activeTeamId}
            className="px-4.5 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:opacity-40 active:scale-95 text-red-950 font-black rounded-lg text-xs flex items-center gap-1.5 transition-all shadow cursor-pointer uppercase tracking-wider"
          >
            <Dice3 className="w-4 h-4" />
            Bốc thăm ngẫu nhiên
          </button>
        </div>
      </div>

      {/* RENDER THE GRID OF 40 SITUATIONS WHEN NOT YET REVEALED */}
      {!sitRevealed ? (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-150 space-y-6">
          <div className="border-b pb-4 border-slate-100">
            <h3 className="text-xl font-extrabold text-[#d92222] uppercase tracking-wide flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
              BẢNG MÃ SỐ BỐC THĂM TÌNH HUỐNG (1 - 40)
            </h3>
            <p className="text-xs text-slate-500 mt-1 font-sans">
              Hội thi gồm <strong>40 thẻ tình huống thực tiễn</strong>. Thí sinh bốc thăm hoặc chỉ định một ô tình huống để hiển thị câu hỏi thuyết trình.
            </p>
          </div>

          {!activeTeamId ? (
            <div className="py-10 text-center text-slate-400 text-sm font-sans italic border border-dashed border-slate-200 rounded-xl">
              Vui lòng chọn một Đội thi ở cột danh sách bên trái trước khi bốc băm thẻ tình huống.
            </div>
          ) : (
            <div className="space-y-5 font-sans">
              <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 flex items-center justify-between">
                <span className="text-sm shrink-0">
                  Đơn vị bốc thăm tình huống: <strong className="text-red-950 text-base">{activeTeam?.name}</strong>
                </span>
                <span className="text-xs bg-amber-600 text-white px-2.5 py-1 rounded-full font-bold">
                  Bảng bốc thăm bảo đảm tính minh bạch
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 gap-2.5">
                {Array.from({ length: 40 }, (_, i) => {
                  const sitNum = i + 1;
                  const isSelected = selectedSitId === sitNum;
                  const isUsed = usedSituations.includes(sitNum);
                  const usedByTeam = teams.find(t => t.currentSituationId === sitNum);

                  return (
                    <button
                      key={sitNum}
                      onClick={() => {
                        setSelectedSitId(sitNum);
                      }}
                      className={`relative p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer select-none pb-6 ${
                        isSelected
                          ? 'bg-amber-400 border-amber-500 text-red-950 scale-105 shadow-md font-bold'
                          : isUsed
                          ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50 cursor-not-allowed shadow-inner'
                          : 'bg-red-50 hover:bg-red-100/80 border-red-100 text-red-800 hover:scale-105 font-semibold'
                      }`}
                      disabled={isUsed && !isSelected}
                    >
                      <span className="text-[9px] font-bold uppercase tracking-wider block opacity-75">T.Huống</span>
                      <span className="text-lg font-black font-mono leading-none">{sitNum}</span>
                      {isUsed && usedByTeam && (
                        <span className="absolute bottom-0.5 left-0 text-[7px] font-sans text-center px-1 truncate w-full font-bold italic text-red-855/80 bg-slate-200/40 rounded-b-xl py-0.5">
                          {usedByTeam.name.replace('Chi bộ ', '')} chọn
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedSitId && (
                <div className="flex flex-col items-center justify-center pt-6 pb-2 animate-fade-in font-sans">
                  <p className="text-sm text-slate-600 mb-2.5 block">
                    Đơn vị lựa chọn: <strong className="text-slate-900">{activeTeam?.name}</strong> • Mã bốc thăm đã chọn: <strong className="text-[#d92222] text-base">Thẻ số {selectedSitId}</strong>
                  </p>
                  <button
                    onClick={() => {
                      setSitRevealed(true);
                      playSound.fanfare();
                      // Save chosen situation index back to the team
                      onSaveScore(activeTeamId, {
                        ...activeTeam?.scores,
                        round3: activeTeam?.scores.round3 || 48,
                      });
                    }}
                    className="px-8 py-3 bg-gradient-to-r from-red-650 to-amber-500 hover:from-red-700 hover:to-amber-600 font-extrabold text-white rounded-xl text-sm uppercase shadow-lg shadow-red-100 active:scale-95 transition-all flex items-center gap-2 cursor-pointer tracking-wider"
                  >
                    <BookOpen className="w-5 h-5 text-white animate-pulse" />
                    Xác nhận mở khóa Câu hỏi tình huống {selectedSitId}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* DISPENSARY DISPLAY PANEL AFTER SELECTION IS REVEALED */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Pane: Situation Board */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-6">
              
              {/* Draw manual selector toolbar */}
              <div className="flex justify-between items-center border-b pb-4 border-slate-100">
                <div className="flex items-center gap-2 font-sans">
                  <span className="p-1.5 bg-red-100 text-[#d92222] rounded-lg">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-bold text-red-950 text-sm">Nội Dung Tình Huống Hội Thi</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Mã số bốc thăm từ 1 đến 40</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSitRevealed(false)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all border border-slate-200 cursor-pointer font-sans"
                  >
                    Đổi Tình Huống Khác
                  </button>

                  <div className="flex items-center gap-2 font-sans">
                    <span className="text-xs text-slate-500 font-bold uppercase">Mã số:</span>
                    <input
                      type="number"
                      min="1"
                      max="40"
                      value={selectedSitId}
                      onChange={(e) => {
                        let val = parseInt(e.target.value);
                        if (isNaN(val)) val = 1;
                        if (val < 1) val = 1;
                        if (val > 40) val = 40;
                        setSelectedSitId(val);
                      }}
                      className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-center w-14 focus:ring-2 focus:ring-[#d92222] focus:outline-none focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Context Text Box */}
              {activeSituation ? (
                <div className="space-y-6">
                  <div className="bg-red-50/40 p-5 rounded-xl border border-red-100/60 shadow-inner">
                    <span className="text-xs font-bold px-2 py-0.5 bg-red-100 text-red-800 rounded mb-3 inline-block uppercase tracking-wider font-sans">
                      {activeSituation.title}
                    </span>
                    <p className="text-xl font-bold text-slate-900 leading-relaxed font-serif whitespace-pre-line">
                      {activeSituation.context}
                    </p>
                  </div>

                  {/* Show/Hide answer suggestions for judges */}
                  <div className="space-y-2">
                    <button
                      onClick={() => setShowAnswer(!showAnswer)}
                      className="flex items-center gap-1.5 px-4.5 py-2 bg-slate-150 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-extrabold transition-all cursor-pointer border border-slate-2.5 font-sans"
                    >
                      <MessageSquare className="w-4 h-4 text-slate-600" />
                      {showAnswer ? 'Ẩn đáp án gợi ý' : 'Hiện gợi ý giải pháp đáp án (Dành cho Giám khảo)'}
                    </button>

                    {showAnswer && (
                      <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1.5 animate-fade-in text-sm leading-relaxed text-slate-850">
                        <strong className="text-emerald-950 flex items-center gap-1 font-serif font-bold text-sm">
                          <ShieldCheck className="w-4 h-4 text-emerald-700" />
                          ĐỀ XUẤT CƠ SỞ ĐÁP ÁN:
                        </strong>
                        <p className="whitespace-pre-line">{activeSituation.suggestedAnswer}</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-slate-400 text-sm italic font-sans animate-pulse">
                  Chưa tải thấy thông tin câu hỏi của mã bốc thăm tình huống này.
                </div>
              )}
            </div>
          </div>

          {/* Right Pane: LED counter clock and point recorder */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* LED Timer Display */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[220px]">
              <div className="absolute inset-0 bg-slate-900 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1rem_1rem]" />
              
              <div className="relative z-10 w-full flex justify-between items-center text-[10px] tracking-wider text-slate-500 font-mono border-b border-slate-900 pb-2.5 uppercase">
                <span>Stopwatch Vòng 3</span>
                <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-emerald-505 animate-pulse bg-emerald-400' : 'bg-red-400'}`} />
              </div>

              <div className="relative z-10 py-2">
                <span className={`text-5xl font-black font-mono tracking-widest leading-none drop-shadow-md select-none ${
                  overtimeSecs > 0 ? 'text-rose-500 animate-pulse' : timeLeft <= 10 && isRunning ? 'text-amber-500' : 'text-emerald-400'
                }`}>
                  {formatTimerString()}
                </span>
                {overtimeSecs > 0 && <span className="block text-[10px] text-rose-400 font-bold uppercase tracking-wider font-mono mt-1">Nộp Trễ: Phạt điểm</span>}
              </div>

              <div className="relative z-10 flex gap-2 w-full justify-center font-sans">
                <button
                  onClick={handleStartPause}
                  disabled={!activeTeamId}
                  className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs rounded-lg font-bold cursor-pointer transition-all ${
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

            {/* Score logs direct layout */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-150 space-y-4">
              <h5 className="font-bold text-[#d92222] flex items-center gap-1 font-serif text-base">
                <Award className="w-4 h-4 text-red-600" />
                ĐIỂM SỐ BAN GIÁM KHẢO CHẤM
              </h5>

              <div className="space-y-4.5">
                
                {/* Content Scores Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="font-bold text-slate-700">Nội Dung Thuyết Trình (Tối đa 50)</span>
                    <span className="font-extrabold text-[#d92222]">{contentScore}đ</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    step="0.5"
                    value={contentScore}
                    onChange={(e) => {
                      let val = Number(e.target.value);
                      if (val < 0) val = 0;
                      if (val > 50) val = 50;
                      setContentScore(val);
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#d92222] bg-white font-sans"
                    placeholder="Nhập thang điểm từ 0 đến 50..."
                  />
                </div>

                {/* Presentation Skill Scores Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="font-bold text-slate-700">Phong Cách Diễn Đạt, Phong Thái (Tối đa 10)</span>
                    <span className="font-extrabold text-[#d92222]">{presentationScore}đ</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.5"
                    value={presentationScore}
                    onChange={(e) => {
                      let val = Number(e.target.value);
                      if (val < 0) val = 0;
                      if (val > 10) val = 10;
                      setPresentationScore(val);
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#d92222] bg-white font-sans"
                    placeholder="Nhập thang điểm từ 0 đến 10..."
                  />
                </div>

                {/* Overtime deduction input */}
                <div className="space-y-1.5 border-t pt-3 border-slate-100 font-sans">
                  <div className="flex justify-between text-xs items-center">
                    <span className="font-bold text-slate-700 flex items-center gap-1">
                      Điểm Trừ Vượt Giờ
                      {overtimeSecs > 0 && <span className="px-1.5 py-0.5 bg-rose-100 text-rose-700 rounded text-[10px] font-bold font-sans">Vượt {overtimeSecs}s</span>}
                    </span>
                    <div className="flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded text-xs font-bold text-red-800 border border-red-100 font-sans">
                      Dự kiến phạt: -{getProposeDeduction()}đ
                    </div>
                  </div>
                  <select
                    value={customDeduction}
                    onChange={(e) => setCustomDeduction(Number(e.target.value))}
                    className="w-full mt-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-red-500 font-sans"
                  >
                    <option value="0">Không phạt nộp trễ (0đ)</option>
                    <option value="1">Trừ 1 điểm (Vượt dưới 30 giây)</option>
                    <option value="3">Trừ 3 điểm (Vượt quá 30 đến 60 giây)</option>
                    <option value="5">Trừ 5 điểm (Vượt quá 60 giây trở lên)</option>
                  </select>
                </div>

                {/* Precomputed Final round scoreboard */}
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-150 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-semibold text-slate-500 block font-sans">Ghi nhận: Chấm điểm Vòng 3</span>
                    <span className="text-slate-605 text-[11px] font-sans">({contentScore} + {presentationScore} - {customDeduction})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider font-sans">Tổng đạt</span>
                    <span className="font-black text-[#d92222] text-2xl font-mono leading-none tracking-tight">
                      {Math.max(0, contentScore + presentationScore - customDeduction)} / 60đ
                    </span>
                  </div>
                </div>

                {successMsg && (
                  <div className="p-2 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-100 font-medium text-center animate-pulse">
                    {successMsg}
                  </div>
                )}

                <button
                  onClick={handleSaveScore}
                  disabled={!activeTeamId}
                  className="w-full flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-850 disabled:bg-slate-100 disabled:text-slate-400 text-white font-extrabold rounded-lg text-xs transition-all shadow cursor-pointer uppercase font-sans tracking-wide"
                >
                  <Save className="w-4 h-4" />
                  Ghi Điểm Thuyết Trình
                </button>

              </div>
            </div>

          </div>

        </div>
      )}

      {/* Rules Notice */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 border-l-4 border-l-[#d92222] text-xs text-slate-600 flex gap-3 font-sans">
        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
        <p className="leading-relaxed font-sans">
          <strong>Lưu ý Giám khảo:</strong> Mỗi thí sinh được bốc thăm chọn 01 tình huống. Thí sinh chuẩn bị và thuyết trình tối đa 5 phút. Vượt quá quy định thời gian, Thư ký sẽ tự động tính toán điểm trừ trực tiếp theo thang quy chế: đến 30 giây trừ 1đ; quá 30 giây đến 60 giây trừ 3đ; quá 60 giây trừ 5đ.
        </p>
      </div>

    </div>
  );
}
