import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Save, ShieldAlert, Sparkles, User, Users } from 'lucide-react';
import { Team } from '../types';
import { playSound } from '../utils/audio';

interface Round1IntroProps {
  teams: Team[];
  activeTeamId: string;
  onSelectTeam: (id: string) => void;
  onSaveScore: (teamId: string, scores: { round1: number }) => void;
  timeLeft: number;
  setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
  isRunning: boolean;
  setIsRunning: (run: boolean) => void;
}

export default function Round1Intro({
  teams,
  activeTeamId,
  onSelectTeam,
  onSaveScore,
  timeLeft,
  setTimeLeft,
  isRunning,
  setIsRunning,
}: Round1IntroProps) {
  
  // Scoring state
  const [contentScore, setContentScore] = useState<number>(10);
  const [formalityScore, setFormalityScore] = useState<number>(10);
  const [successMsg, setSuccessMsg] = useState('');

  const activeTeam = teams.find(t => t.id === activeTeamId);

  // Synchronize scoring values when activeTeam changes
  useEffect(() => {
    if (activeTeam) {
      setContentScore(activeTeam.scores.round1 >= 10 ? 10 : activeTeam.scores.round1);
      setFormalityScore(activeTeam.scores.round1 > 10 ? activeTeam.scores.round1 - 10 : 10);
      setSuccessMsg('');
    }
  }, [activeTeamId, activeTeam]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(300);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSave = () => {
    if (!activeTeamId) return;
    const total = Number(contentScore) + Number(formalityScore);
    onSaveScore(activeTeamId, { round1: total });
    
    setSuccessMsg(`Lưu điểm thành công cho ${activeTeam?.name}: ${total}đ!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800 font-serif">
      
      {/* Title & Introduction block */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif text-red-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            PHẦN THI 1: THI CHÀO HỎI (GIỚI THIỆU CHI BỘ)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-sans">
            Thí sinh tự giới thiệu, tối đa <strong>05 phút</strong>. Tổng điểm: <strong>20 điểm</strong> (Nội dung: 10đ, Hình thức: 10đ).
          </p>
        </div>

        {/* Team Selector */}
        <div className="flex items-center gap-3 w-full md:w-auto font-sans">
          <label className="text-sm font-semibold text-slate-600 shrink-0 flex items-center gap-1.5">
            <Users className="w-4 h-4" /> Đội thi:
          </label>
          <select
            value={activeTeamId}
            onChange={(e) => onSelectTeam(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-medium focus:ring-2 focus:ring-red-500 focus:outline-none w-full md:w-64"
          >
            <option value="">-- Chọn đội thi --</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.representative})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left pane: Dynamic timer deck */}
        <div className="lg:col-span-7 bg-slate-950 text-slate-100 p-8 rounded-2xl shadow-xl flex flex-col justify-between items-center text-center relative overflow-hidden border border-slate-900 min-h-[340px]">
          {/* Subtle visual grid inside timer container to look like high-quality scoreboard screen */}
          <div className="absolute inset-0 bg-slate-900 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
          
          <div className="relative z-10 w-full flex justify-between items-center text-xs tracking-wider text-slate-500 border-b border-slate-900 pb-3 uppercase font-mono">
            <span>Stopwatch Vòng 1</span>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
              <span>{isRunning ? 'ĐANG CHẠY' : 'TẠM DỪNG'}</span>
            </div>
          </div>

          {/* TIMER DISPLAY */}
          <div className="relative z-10 py-6 my-2">
            <span className={`text-7xl sm:text-8xl font-black font-mono tracking-widest leading-none drop-shadow-md select-none ${
              timeLeft <= 10 && isRunning ? 'text-red-505 animate-pulse text-red-500' : timeLeft <= 60 ? 'text-yellow-400' : 'text-emerald-400'
            }`}>
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* Quick Action Button Panel */}
          <div className="relative z-10 flex gap-4 w-full justify-center font-sans">
            <button
              onClick={handleStartPause}
              disabled={!activeTeamId}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold cursor-pointer transition-all ${
                !activeTeamId ? 'bg-slate-800 text-slate-600 cursor-not-allowed' :
                isRunning ? 'bg-yellow-500 hover:bg-yellow-600 text-yellow-950' : 'bg-emerald-500 hover:bg-emerald-600 text-emerald-950'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isRunning ? 'Tạm dừng' : 'Tính giờ'}
            </button>
            <button
              onClick={handleReset}
              disabled={!activeTeamId}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-all border border-slate-700 cursor-pointer disabled:opacity-40"
            >
              <RotateCcw className="w-5 h-5" />
              Đặt lại
            </button>
          </div>
        </div>

        {/* Right pane: Score Recording Card */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-md border border-slate-150 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b pb-3 border-slate-100">
              <h4 className="font-bold text-[#d92222] flex items-center gap-1.5 text-base">
                <User className="w-4 h-4 text-red-600" />
                GHI ĐIỂM CHO ĐỘI THI
              </h4>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">
                {activeTeam ? `${activeTeam.name} - ${activeTeam.representative}` : 'Vui lòng chọn một đội thi để nhập điểm'}
              </p>
            </div>

            {activeTeam ? (
              <div className="space-y-4 py-2">
                {/* Score Input: Content */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-sans">
                    <span className="font-bold text-slate-700">Điểm Nội Dung (Tối đa 10)</span>
                    <span className="font-extrabold text-[#d92222]">{contentScore} điểm</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    placeholder="Nhập điểm từ 0.0 đến 10.0"
                    value={contentScore}
                    onChange={(e) => {
                      let val = Number(e.target.value);
                      if (val < 0) val = 0;
                      if (val > 10) val = 10;
                      setContentScore(val);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-[#d92222] bg-white font-sans"
                  />
                </div>

                {/* Score Input: Formality */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-sans font-bold">
                    <span className="font-bold text-slate-700">Hình Thức Thể Hiện (Tối đa 10)</span>
                    <span className="font-extrabold text-[#d92222]">{formalityScore} điểm</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    placeholder="Nhập điểm từ 0.0 đến 10.0"
                    value={formalityScore}
                    onChange={(e) => {
                      let val = Number(e.target.value);
                      if (val < 0) val = 0;
                      if (val > 10) val = 10;
                      setFormalityScore(val);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-[#d92222] bg-white font-sans"
                  />
                </div>

                {/* Total Preview */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-center text-sm font-sans">
                  <span className="font-bold text-slate-750">Dự kiến tổng điểm đạt được:</span>
                  <span className="font-black text-[#d92222] text-xl font-mono">
                    {Number(contentScore) + Number(formalityScore)} / 20đ
                  </span>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-sm italic font-sans border border-dashed border-slate-200 rounded-xl">
                Chưa có thông tin đội thi đang hoạt động.
              </div>
            )}
          </div>

          {/* Success messages & triggers */}
          <div className="space-y-3 mt-4 font-sans">
            {successMsg && (
              <div className="p-2 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-100 font-medium text-center animate-pulse">
                {successMsg}
              </div>
            )}

            <button
              onClick={handleSave}
              disabled={!activeTeamId}
              className="w-full flex items-center justify-center gap-2 py-3 cursor-pointer bg-gradient-to-r from-red-650 to-red-750 hover:from-red-700 hover:to-red-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-extrabold rounded-xl transition-all shadow shadow-red-100 uppercase text-xs tracking-wider"
            >
              <Save className="w-5 h-5" />
              Lưu & Xác Nhận Điểm Vòng 1
            </button>
          </div>

        </div>

      </div>

      {/* Rules Notice */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 border-l-4 border-l-[#d92222] text-xs text-slate-600 flex gap-3 font-sans">
        <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
        <p className="leading-relaxed">
          <strong>Lưu ý Giám khảo:</strong> Ban Giám khảo cho điểm trực tiếp vào phiếu điểm cá nhân. Thư ký tổng hợp điểm trung bình cộng của các giám khảo để ra điểm chính thức làm cơ sở xếp thứ hạng chung cuộc. Điểm nhập ở đây biểu thị cho điểm tổng hợp cuối cùng của đội.
        </p>
      </div>

    </div>
  );
}
