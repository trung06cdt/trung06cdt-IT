import React, { useState, useEffect } from 'react';
import { Award, BookOpen, HelpCircle, Trophy, Users, X, Clock, HelpCircle as QuizIcon, FileText, Gift } from 'lucide-react';
import { Team, ActiveRoundTab, Question, Situation } from '../types';
import { getQuestionSet } from '../data/questions';
import { getSituation } from '../data/situations';

interface ProjectorViewProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: ActiveRoundTab;
  teams: Team[];
  activeTeamId: string;
  selectedSet: number;
  selectedSituationId: number;
  showAnswer: boolean;
  timeLeft: number;
  overtimeSecs: number;
  isRunning: boolean;
  choices: Record<number, 'A' | 'B' | 'C' | 'D'>;
  currentIdx: number;
  quizRevealed: boolean;
  sitRevealed: boolean;
  logoUrl?: string;
}

export default function ProjectorView({
  isOpen,
  onClose,
  activeTab,
  teams,
  activeTeamId,
  selectedSet,
  selectedSituationId,
  showAnswer,
  timeLeft,
  overtimeSecs,
  isRunning,
  choices,
  currentIdx,
  quizRevealed,
  sitRevealed,
  logoUrl,
}: ProjectorViewProps) {
  
  const [localClock, setLocalClock] = useState('');

  // Local Clock inside projector
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setLocalClock(now.toLocaleTimeString('vi-VN'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const activeTeam = teams.find(t => t.id === activeTeamId);
  const questionsList = getQuestionSet(selectedSet);
  const currentQ = questionsList[currentIdx];
  const activeSituation = getSituation(selectedSituationId);

  // Compute ranking for scoreboard view
  const rankTeams = () => {
    return teams.map(team => {
      const r1 = team.scores.round1;
      const r2 = team.scores.round2;
      const r3_final = Math.max(0, team.scores.round3 - team.scores.deduction);
      const total = r1 + r2 + r3_final;
      return {
        ...team,
        total,
        ded: team.scores.deduction,
      };
    }).sort((a, b) => {
      if (b.total !== a.total) return b.total - a.total;
      return a.ded - b.ded; // lower deductions rank high
    });
  };

  const ranked = rankTeams();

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

  const usedSetsList = teams
    .filter(t => t.id !== activeTeamId && t.currentSetId !== undefined)
    .map(t => t.currentSetId as number);

  const usedSituationsList = teams
    .filter(t => t.id !== activeTeamId && t.currentSituationId !== undefined)
    .map(t => t.currentSituationId as number);

  return (
    <div className="fixed inset-0 bg-[#7c1919] z-50 overflow-y-auto flex flex-col justify-between text-yellow-105 font-serif font-medium select-none p-5 sm:p-8 animate-fade-in">
      
      {/* Decorative gold border frame like official Vietnamese assemblies */}
      <div className="absolute inset-4 border-2 border-dashed border-amber-500/30 rounded-lg pointer-events-none z-0" />
      <div className="absolute inset-6 border border-amber-500/40 rounded pointer-events-none z-0" />

      {/* HEADER SECTION */}
      <div className="relative z-10 flex justify-between items-start border-b border-amber-500/20 pb-4">
        
        {/* National / Party Symbol or Custom Logo */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-amber-550 bg-gradient-to-br from-yellow-350 to-amber-500 text-red-955 font-sans font-black flex items-center justify-center text-5xl shadow border-2 border-amber-400 overflow-hidden select-none shrink-0">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              "☭"
            )}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black uppercase text-amber-300 tracking-wide drop-shadow">
              HỘI THI “BÍ THƯ CHI BỘ GIỎI” LẦN I - NĂM 2026
            </h1>
            <p className="text-xs sm:text-sm font-sans font-semibold tracking-wider text-amber-200 mt-0.5 uppercase">
              XÃ AN VINH • ĐẢNG ỦY BAN TỔ CHỨC HỘI THI
            </p>
          </div>
        </div>

        {/* Local time and close buttons */}
        <div className="flex items-center gap-4 text-xs font-sans text-amber-300">
          <div className="text-right hidden sm:block">
            <span className="block opacity-70 uppercase tracking-widest font-mono text-[10px]">Giờ Trình Chiếu</span>
            <span className="block font-bold text-sm tracking-widest font-mono">{localClock || "10:00:00"}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 px-3 bg-amber-500 hover:bg-amber-600 text-red-950 rounded font-sans font-bold flex items-center gap-1 transition-all cursor-pointer shadow-lg"
          >
            <X className="w-4 h-4" />
            Thoát Trình Chiếu
          </button>
        </div>

      </div>

      {/* CENTRAL PRESENTATION PANELS */}
      <div className="relative z-10 flex-1 my-6 flex flex-col justify-center items-center">
        
        {/* TAB 1: INTRO VIEW */}
        {activeTab === ActiveRoundTab.INTRO && (
          <div className="text-center space-y-8 max-w-4xl animate-fade-in">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-amber-300 tracking-wide leading-tight uppercase font-serif drop-shadow-lg">
              Chào Mừng Quý vị Đại Biểu & Các Thí Sinh <br />
              Đến Với Hội Thi Bí Thư Chi Bộ Giỏi!
            </h2>
            
            <p className="text-lg sm:text-2xl text-amber-100 font-sans tracking-wide leading-relaxed italic max-w-3xl mx-auto">
              "Đợt sinh hoạt chính trị sâu rộng nhằm góp phần nâng cao năng lực lãnh đạo, sức chiến đấu của tổ chức Đảng và bồi dưỡng nghiệp vụ công tác xây dựng Đảng tại cơ sở xã An Vinh."
            </p>

            <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-6 text-slate-100 font-sans">
              <div className="bg-red-900/60 p-4 rounded-xl border border-amber-500/20 text-center">
                <span className="block font-bold text-amber-300 text-lg uppercase mb-1">Vòng 1</span>
                <span className="text-sm">Chào Hỏi</span>
              </div>
              <div className="bg-red-900/60 p-4 rounded-xl border border-amber-500/20 text-center">
                <span className="block font-bold text-amber-300 text-lg uppercase mb-1">Vòng 2</span>
                <span className="text-sm">Trắc Nghiệm</span>
              </div>
              <div className="bg-red-900/60 p-4 rounded-xl border border-amber-500/20 text-center">
                <span className="block font-bold text-amber-300 text-lg uppercase mb-1">Vòng 3</span>
                <span className="text-sm">Thuyết Trình</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ROUND 1 CHÀO HỎI VIEW */}
        {activeTab === ActiveRoundTab.ROUND1 && (
          <div className="text-center w-full max-w-4xl space-y-10 animate-fade-in">
            <div className="space-y-2">
              <span className="px-4 py-1.5 bg-yellow-500/25 text-amber-300 rounded-full font-sans text-xs uppercase font-bold tracking-widest border border-amber-500/30">
                Phần thi thứ nhất
              </span>
              <h2 className="text-4xl font-black text-amber-300 font-serif uppercase tracking-wider">
                VÒNG THI CHÀO HỎI (GIỚI THIỆU)
              </h2>
            </div>

            {/* Active performing team details */}
            {activeTeam ? (
              <div className="bg-red-950/40 p-8 rounded-2xl border border-amber-500/20 space-y-4 max-w-2xl mx-auto shadow-2xl backdrop-blur-sm">
                <span className="text-sm text-amber-400 font-sans uppercase tracking-widest block font-bold">Thí sinh trình bày:</span>
                <h3 className="text-3xl font-extrabold text-amber-100 font-serif uppercase">{activeTeam.name}</h3>
                <p className="text-xl text-amber-200 mt-1 font-sans italic">Đồng chí: {activeTeam.representative}</p>
              </div>
            ) : (
              <p className="text-xl text-amber-400 italic font-sans py-8">Vui lòng chọn đội thi bên điều khiển...</p>
            )}

            {/* Synced giant timer displaying countdown */}
            {activeTeam && (
              <div className="space-y-2 max-w-sm mx-auto">
                <p className="text-xs text-amber-300/60 font-sans font-bold tracking-widest uppercase">Thời gian trình bày</p>
                <div className={`p-4 bg-slate-950/70 rounded-2xl border-2 font-mono text-5xl sm:text-6xl font-black tracking-widest shadow-inner ${
                  timeLeft <= 10 && isRunning ? 'text-red-500 border-red-500 animate-pulse' : timeLeft <= 60 ? 'text-yellow-400 border-yellow-500/30' : 'text-emerald-400 border-emerald-500/20'
                }`}>
                  {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ROUND 2 QUIZ VIEW */}
        {activeTab === ActiveRoundTab.ROUND2 && (
          <div className="w-full max-w-5xl space-y-6 animate-fade-in text-center sm:text-left">
            {!quizRevealed ? (
              /* SCREEN WHEN QUESTIONS ARE NOT UNLOCKED YET (30 BOXES GRID FOR AUDIENCE!) */
              <div className="space-y-8 animate-fade-in w-full text-center">
                <div className="space-y-2">
                  <span className="px-4 py-1.5 bg-amber-500/20 text-amber-300 rounded-full font-sans text-xs uppercase font-extrabold tracking-widest border border-amber-500/30">
                    Sửa đổi luật bốc thăm
                  </span>
                  <h2 className="text-3xl font-black text-amber-300 font-serif uppercase tracking-normal">
                    CHI BỘ ĐANG TIẾN HÀNH BỐC THĂM ĐỀ THI TRẮC NGHIỆM
                  </h2>
                  {activeTeam ? (
                    <p className="text-lg text-amber-100 font-sans">
                      Chi bộ đang thực hiện: <strong className="text-white text-xl">{activeTeam.name}</strong> • Đồng chí: {activeTeam.representative}
                    </p>
                  ) : (
                    <p className="text-slate-400 italic text-base">Ban Thư ký chưa chỉ định đội dự thi...</p>
                  )}
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3 max-w-4xl mx-auto pt-4">
                  {Array.from({ length: 30 }, (_, i) => {
                    const setNum = i + 1;
                    const isSelected = selectedSet === setNum;
                    const isUsed = usedSetsList.includes(setNum);
                    const usedByTeam = teams.find(t => t.currentSetId === setNum);

                    return (
                      <div
                        key={setNum}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all duration-550 pb-5 ${
                          isSelected
                            ? 'bg-gradient-to-b from-yellow-350 to-amber-500 text-red-955 scale-110 shadow-lg shadow-amber-400/20 border-yellow-300 font-sans font-bold ring-2 ring-amber-300 animate-pulse'
                            : isUsed
                            ? 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-45'
                            : 'bg-red-950/40 border-amber-500/20 text-amber-300/80 hover:bg-red-900/30 font-sans'
                        }`}
                      >
                        <span className="text-[9px] font-sans font-bold uppercase tracking-wide opacity-75">Đề</span>
                        <span className="text-xl font-black font-mono leading-none">{setNum}</span>
                        {isUsed && usedByTeam && (
                          <span className="text-[7.5px] font-sans text-center px-0.5 mt-0.5 truncate w-full font-bold text-red-300 italic">
                            {usedByTeam.name.replace('Chi bộ ', '')} chọn
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
                
                {activeTeam && selectedSet && (
                  <div className="pt-4 animate-bounce">
                    <p className="text-sm font-sans tracking-wide text-amber-300 uppercase font-extrabold flex items-center justify-center gap-2">
                      <Gift className="w-5 h-5 text-yellow-400 animate-pulse" />
                      BTC chuẩn bị mở hộp câu hỏi: Hộp đề {selectedSet} của {activeTeam.name}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* SCREEN WHEN QUESTIONS ARE REVEALED IN REALTIME */
              <div className="space-y-6 pt-2 text-left w-full">
                <div className="flex flex-col sm:flex-row justify-between items-center border-b border-amber-500/10 pb-4 gap-4">
                  <div className="space-y-1.5">
                    <span className="p-1 px-3 bg-yellow-400/20 rounded font-sans text-[10px] font-bold tracking-widest uppercase text-amber-300 border border-amber-500/30 inline-block">
                      Phần thi thứ hai
                    </span>
                    <h2 className="text-2xl font-bold uppercase tracking-wide text-amber-300 font-serif">
                      VÒNG THI NHẬN THỨC (TRẮC NGHIỆM)
                    </h2>
                    {activeTeam && (
                      <p className="text-base text-amber-100/90 font-sans font-medium">
                        Đội: <strong className="text-white text-lg">{activeTeam.name}</strong> • Đồng chí: {activeTeam.representative}
                      </p>
                    )}
                  </div>

                  {/* Central high size timer widget */}
                  <div className="flex items-center gap-4 bg-slate-950/60 p-4 py-3.5 rounded-xl border border-amber-500/20">
                    <div className="text-right">
                      <span className="block text-[9px] font-sans font-semibold uppercase tracking-widest text-slate-400">Thời gian</span>
                      <span className="block text-xs font-mono text-slate-500 font-bold">Bộ đề {selectedSet}</span>
                    </div>
                    <div className={`text-4xl font-mono font-black tracking-widest ${
                      timeLeft <= 10 && isRunning ? 'text-rose-500 animate-pulse' : timeLeft <= 30 ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {formatTimerString()}
                    </div>
                  </div>
                </div>

                {/* Displaying active question */}
                {currentQ ? (
                  <div className="space-y-6 pt-2 text-left w-full">
                    
                    {/* Large question body */}
                    <div className="bg-red-950/40 p-6 rounded-2xl border border-amber-500/15">
                      <span className="px-2 py-0.5 bg-amber-400 text-red-955 font-bold font-sans rounded text-xs mb-3 inline-block uppercase shadow">
                        Câu Hỏi Số {currentIdx + 1}
                      </span>
                      <p className="text-2xl leading-relaxed text-yellow-100 font-serif font-black">
                        {currentQ.questionText}
                      </p>
                    </div>

                    {/* Displaying grid options */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(Object.keys(currentQ.options) as Array<'A' | 'B' | 'C' | 'D'>).map((key) => {
                        const optText = currentQ.options[key];
                        const isCandidateChoice = choices[currentIdx] === key;
                        const isCorrectAnswer = currentQ.correctAnswer === key;

                        let bgStyle = "bg-red-950/20 border-white/10 text-amber-100/90";
                        let checkedCircle = "border-white/20 text-transparent";

                        if (isCandidateChoice) {
                          bgStyle = "bg-amber-400/25 border-yellow-400 font-bold text-yellow-101";
                          checkedCircle = "bg-yellow-500 text-red-950 border-yellow-300";
                        }

                        // Synced show answer overlay
                        if (showAnswer) {
                          if (isCorrectAnswer) {
                            bgStyle = "bg-emerald-500/40 border-emerald-400 font-black text-emerald-101 shadow-lg shadow-emerald-950/20";
                            checkedCircle = "bg-emerald-500 text-white border-emerald-300";
                          } else if (isCandidateChoice) {
                            bgStyle = "bg-rose-500/20 border-rose-400 line-through opacity-60";
                            checkedCircle = "bg-rose-500 text-white border-rose-300";
                          }
                        }

                        return (
                          <div
                            key={key}
                            className={`p-4 sm:p-5 rounded-2xl border flex items-start gap-4 transition-all duration-300 ${bgStyle}`}
                          >
                            <span className={`w-8 h-8 rounded-full border flex items-center justify-center font-sans font-bold text-sm shrink-0 ${checkedCircle}`}>
                              {key}
                            </span>
                            <span className="text-base sm:text-lg leading-relaxed text-slate-100/95">{optText}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between items-center pt-2 font-sans text-xs text-amber-200/50">
                      <span>Trình chiếu đồng bộ • Sử dụng phím lựa chọn ở ban điều khiển</span>
                      <span className="font-bold uppercase tracking-widest text-[#FFD700]">
                        Trắc nghiệm đề số {selectedSet}
                      </span>
                    </div>

                  </div>
                ) : (
                  <p className="py-20 text-center italic text-xl">Không tìm thấy câu hỏi...</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: ROUND 3 SITUATION VIEW */}
        {activeTab === ActiveRoundTab.ROUND3 && (
          <div className="w-full max-w-5xl space-y-6 animate-fade-in text-center sm:text-left">
            {!sitRevealed ? (
              /* SCREEN WHEN QUESTIONS ARE NOT UNLOCKED YET (40 BOXES GRID FOR AUDIENCE!) */
              <div className="space-y-8 animate-fade-in w-full text-center">
                <div className="space-y-2">
                  <span className="px-4 py-1.5 bg-amber-500/20 text-amber-300 rounded-full font-sans text-xs uppercase font-extrabold tracking-widest border border-amber-500/30">
                    Bốc thăm thẻ số
                  </span>
                  <h2 className="text-3xl font-black text-amber-305 font-serif uppercase tracking-normal text-amber-300">
                    CÁC CHI BỘ ĐANG CHỌN THẺ TÌNH HUỐNG THỰC TIỄN
                  </h2>
                  {activeTeam ? (
                    <p className="text-lg text-amber-100 font-sans">
                      Đơn vị đang bốc thăm: <strong className="text-white text-xl">{activeTeam.name}</strong> • Đồng chí: {activeTeam.representative}
                    </p>
                  ) : (
                    <p className="text-slate-400 italic text-base">Ban Thư ký chưa chỉ định đội dự thi...</p>
                  )}
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2.5 max-w-4xl mx-auto pt-3">
                  {Array.from({ length: 40 }, (_, i) => {
                    const sitNum = i + 1;
                    const isSelected = selectedSituationId === sitNum;
                    const isUsed = usedSituationsList.includes(sitNum);
                    const usedByTeam = teams.find(t => t.currentSituationId === sitNum);

                    return (
                      <div
                        key={sitNum}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-all duration-550 pb-5 ${
                          isSelected
                            ? 'bg-gradient-to-b from-yellow-350 to-amber-500 text-red-955 scale-110 shadow-lg shadow-amber-400/20 border-yellow-300 font-sans font-bold ring-2 ring-amber-305 animate-pulse'
                            : isUsed
                            ? 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-45'
                            : 'bg-red-950/40 border-amber-500/20 text-amber-300/80 hover:bg-red-900/30 font-sans'
                        }`}
                      >
                        <span className="text-[8px] font-sans font-bold uppercase tracking-wide opacity-75">Thẻ</span>
                        <span className="text-lg font-black font-mono leading-none">{sitNum}</span>
                        {isUsed && usedByTeam && (
                          <span className="text-[7px] font-sans text-center px-0.5 mt-0.5 mt-auto truncate w-full font-bold text-red-300 italic font-medium">
                            {usedByTeam.name.replace('Chi bộ ', '')} chọn
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {activeTeam && selectedSituationId && (
                  <div className="pt-4 animate-bounce">
                    <p className="text-sm font-sans tracking-wide text-amber-300 uppercase font-extrabold flex items-center justify-center gap-2">
                      <Gift className="w-5 h-5 text-yellow-400 animate-pulse animate-spin" />
                      BTC chuẩn bị giải mã: Thẻ tình huống {selectedSituationId} của {activeTeam.name}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* SCREEN WHEN QUESTIONS ARE UNLOCKED */
              <div className="space-y-6 pt-2 text-left w-full">
                <div className="flex flex-col sm:flex-row justify-between items-center border-b border-amber-500/10 pb-4 gap-4">
                  <div className="space-y-1.5">
                    <span className="p-1 px-3 bg-yellow-400/20 rounded font-sans text-[10px] font-bold tracking-widest uppercase text-amber-300 border border-amber-500/30 inline-block">
                      Phần thi thứ ba
                    </span>
                    <h2 className="text-2xl font-bold uppercase tracking-wide text-amber-300 font-serif">
                      VÒNG THI THUYẾT TRÌNH & XỬ LÝ TÌNH HUỐNG
                    </h2>
                    {activeTeam && (
                      <p className="text-base text-amber-100/90 font-sans font-medium">
                        Đội: <strong className="text-white text-lg">{activeTeam.name}</strong> • Đồng chí: {activeTeam.representative}
                      </p>
                    )}
                  </div>

                  {/* Floating synced timer box */}
                  <div className={`flex items-center gap-4 p-4 py-3.5 rounded-xl border transition-colors ${
                    overtimeSecs > 0 ? 'bg-red-900 border-red-500' : 'bg-slate-950/60 border-amber-500/20'
                  }`}>
                    <div className="text-right">
                      <span className="block text-[9px] font-sans font-semibold uppercase tracking-widest text-slate-400">Đếm Ngược</span>
                      <span className="block text-xs font-sans text-amber-300 font-bold">Chuẩn bị & Trình bày</span>
                    </div>
                    <div className={`text-4xl font-mono font-black tracking-widest ${
                      overtimeSecs > 0 ? 'text-red-300 animate-pulse' : timeLeft <= 30 && isRunning ? 'text-yellow-400' : 'text-emerald-400'
                    }`}>
                      {formatTimerString()}
                    </div>
                  </div>
                </div>

                {/* Situation context details display */}
                {activeSituation ? (
                  <div className="space-y-6 pt-2">
                    
                    {/* Big context block */}
                    <div className="bg-red-950/40 p-8 rounded-3xl border border-amber-500/20 space-y-5 shadow-2xl backdrop-blur-sm">
                      <span className="px-3.5 py-1 bg-amber-400 text-red-955 font-black rounded text-xs inline-block uppercase tracking-wider font-sans shadow">
                        TÌNH HUỐNG BỐC THĂM SỐ {selectedSituationId}
                      </span>
                      
                      <p className="text-2xl leading-relaxed text-yellow-101 font-serif font-black whitespace-pre-line text-left">
                        {activeSituation.context}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-xs font-sans text-amber-300/40">
                      <span>Ban bốc thăm đề án tình huống xã An Vinh 2026</span>
                      <span>Tình huống số {selectedSituationId} / 40</span>
                    </div>

                  </div>
                ) : (
                  <p className="py-24 text-center italic text-xl">Đang tải câu hỏi tình huống...</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SCOREBOARD / STATISTICS VIEW */}
        {activeTab === ActiveRoundTab.SCOREBOARD && (
          <div className="w-full max-w-5xl space-y-6 animate-fade-in text-center font-sans">
            
            <div className="space-y-2 border-b border-amber-500/15 pb-4">
              <span className="p-1 px-3.5 bg-yellow-400/25 text-amber-300 rounded font-bold text-[10px] tracking-widest uppercase border border-amber-500/30 inline-block">
                KẾT QUẢ TỔNG SỨC KHỎE HỘI THI
              </span>
              <h2 className="text-3xl font-serif font-black uppercase text-amber-300 tracking-wider">
                BẢNG VÀNG ĐIỂM SỐ CHUNG CUỘC
              </h2>
            </div>

            {/* Display list of scoreboard rankings with big numbers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
              {ranked.map((team, idx) => {
                let badgeTheme = "bg-red-900/40 border-amber-500/20 text-amber-100";
                let rankLabel = `#${idx + 1}`;
                
                if (idx === 0) {
                  badgeTheme = "bg-gradient-to-r from-yellow-500/20 to-amber-500/30 border-yellow-500 text-yellow-100 shadow-lg shadow-yellow-900/10";
                  rankLabel = "🏆 QUYÊN ĐỊNH NHẤT";
                } else if (idx === 1) {
                  badgeTheme = "bg-gradient-to-r from-slate-300/15 to-slate-400/25 border-slate-400 text-slate-100";
                  rankLabel = "🥈 GIẢI NHÌ";
                } else if (idx === 2) {
                  badgeTheme = "bg-gradient-to-r from-orange-400/15 to-amber-800/20 border-orange-600 text-amber-200";
                  rankLabel = "🥉 GIẢI BA";
                }

                return (
                  <div
                    key={team.id}
                    className={`p-5 rounded-2xl border flex items-center justify-between transition-all duration-500 ${badgeTheme}`}
                  >
                    <div className="text-left space-y-1">
                      <span className="text-[10px] font-bold tracking-widest text-amber-400 block">
                        {rankLabel}
                      </span>
                      <h4 className="text-lg font-serif font-extrabold text-white">
                        {team.name}
                      </h4>
                      <p className="text-xs italic text-amber-200/70">
                        Đồng chí: {team.representative}
                      </p>
                    </div>

                    <div className="text-right flex flex-col justify-center">
                      <span className="text-slate-400 font-normal text-[9px] uppercase tracking-wider block">Tổng điểm</span>
                      <span className="text-3xl font-black font-mono text-amber-300 tracking-tighter">
                        {team.total} <span className="text-[11px] font-sans font-medium text-amber-100/60">điểm</span>
                      </span>
                      {team.ded > 0 && (
                        <span className="text-[10px] text-red-400 font-bold font-sans">
                          (Deductions: -{team.ded}đ)
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center pt-8 text-xs text-amber-200/30 font-sans uppercase tracking-[0.2em]">
              ĐAG BỘ XÃ AN VINH • Đoàn kết - Dân chủ - Kỷ cương - Gương mẫu
            </div>

          </div>
        )}

      </div>

      {/* FOOTER AREA */}
      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center border-t border-amber-500/20 pt-4 text-xs font-sans text-amber-300/60 gap-3">
        <span>Hội trường UBND xã An Vinh • Thôn 2 An Dũng, Gia Lai</span>
        <span className="font-semibold uppercase tracking-wider text-amber-300/80">
          Phần mềm Trình Chiếu Slides Chuyên Nghiệp v2026
        </span>
      </div>

    </div>
  );
}
