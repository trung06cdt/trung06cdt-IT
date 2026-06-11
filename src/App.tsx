/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ActiveRoundTab,
  Team,
  Question,
  Situation
} from './types';
import { playSound } from './utils/audio';

import IntroductionSlide from './components/IntroductionSlide';
import Round1Intro from './components/Round1Intro';
import Round2Quiz from './components/Round2Quiz';
import Round3Situations from './components/Round3Situations';
import Scoreboard from './components/Scoreboard';
import ProjectorView from './components/ProjectorView';
import SystemConfigModal from './components/SystemConfigModal';

import {
  Trophy,
  Tv,
  Users,
  FileText,
  Volume2,
  Clock,
  Award,
  HelpCircle,
  HelpCircle as QuizIcon,
  BookOpen
} from 'lucide-react';

const INITIAL_TEAMS: Team[] = [
  { id: 'team-1', name: 'Chi bộ Thôn 1', representative: 'Đồng chí Nguyễn Văn Hùng', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-2', name: 'Chi bộ Thôn 2 (An Dũng)', representative: 'Đồng chí Đinh Kim Giang', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-3', name: 'Chi bộ Thôn 3', representative: 'Đồng chí Kpă H’Luy', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-4', name: 'Chi bộ Trường học xã An Vinh', representative: 'Đồng chí Lê Thị Hoa', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-5', name: 'Chi bộ Công an xã', representative: 'Đồng chí Trần Quốc Việt', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-6', name: 'Chi bộ Quân sự xã', representative: 'Đồng chí Đinh Văn Chơ', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-7', name: 'Chi bộ Thôn 4', representative: 'Đồng chí Đinh Văn Thu', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-8', name: 'Chi bộ Thôn 5', representative: 'Đồng chí Rơ Châm H’Yă', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-9', name: 'Chi bộ Thôn 6', representative: 'Đồng chí Siu Bình', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-10', name: 'Chi bộ Y tế xã', representative: 'Đồng chí Lê Minh Tâm', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-11', name: 'Chi bộ UBND xã', representative: 'Đồng chí Đinh Văn Kát', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-12', name: 'Chi bộ Tư pháp & Tổ chức', representative: 'Đồng chí Trần Anh Tuấn', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-13', name: 'Chi bộ Thôn Đăk Kơ Ning', representative: 'Đồng chí Đinh Văn Bưm', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-14', name: 'Chi bộ Thôn Kon Kơ Lăk', representative: 'Đồng chí Đinh Văn Gớp', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-15', name: 'Chi bộ Thôn Leng Tô', representative: 'Đồng chí Đinh Văn Hlý', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-16', name: 'Chi bộ Thôn Kon Hnơng', representative: 'Đồng chí Đinh Văn Blá', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-17', name: 'Chi bộ Thôn Klay', representative: 'Đồng chí Đinh Văn Pror', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-18', name: 'Chi bộ Thôn Đinh Ruối', representative: 'Đồng chí Đinh Văn Plách', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-19', name: 'Chi bộ Khối Mặt trận', representative: 'Đồng chí Nguyễn Thị Mai', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-20', name: 'Chi bộ Khối Tuyên giáo', representative: 'Đồng chí Lê Huy Hoàng', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-21', name: 'Chi bộ Trường Tiểu học', representative: 'Đồng chí Đinh Thị Thơm', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-22', name: 'Chi bộ Trường THCS An Vinh', representative: 'Đồng chí Đinh Văn Gih', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-23', name: 'Chi bộ Mầm non An Vinh', representative: 'Đồng chí Thẩm Thị Lịch', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-24', name: 'Chi bộ Thôn 7', representative: 'Đồng chí Đinh Văn Chư', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-25', name: 'Chi bộ Thôn 8', representative: 'Đồng chí Đinh Văn Đang', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-26', name: 'Chi bộ Thôn 9', representative: 'Đồng chí Đinh Văn Gách', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-27', name: 'Chi bộ Thôn 10', representative: 'Đồng chí Đinh Văn Klơ', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-28', name: 'Chi bộ Nông dân', representative: 'Đồng chí Đinh Văn Mít', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-29', name: 'Chi bộ Phụ nữ', representative: 'Đồng chí Đinh Thị Chui', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } },
  { id: 'team-30', name: 'Chi bộ Cựu chiến binh', representative: 'Đồng chí Đinh Văn Mung', scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 } }
];

export default function App() {
  const [teams, setTeams] = useState<Team[]>(() => {
    const cached = localStorage.getItem('AN_VINH_CONTEST_TEAMS');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        // fallback
      }
    }
    return INITIAL_TEAMS;
  });

  const [logoUrl, setLogoUrl] = useState<string>(() => {
    return localStorage.getItem('AN_VINH_APP_LOGO') || '';
  });
  const [configOpen, setConfigOpen] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<ActiveRoundTab>(ActiveRoundTab.INTRO);
  const [activeTeamId, setActiveTeamId] = useState<string>('');

  // Senders for synchronized projector values
  const [selectedSet, setSelectedSet] = useState<number>(1);
  const [selectedSituationId, setSelectedSituationId] = useState<number>(1);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [projectorOpen, setProjectorOpen] = useState<boolean>(false);
  
  // Realtime display locks for audience screens
  const [quizRevealed, setQuizRevealed] = useState<boolean>(false);
  const [sitRevealed, setSitRevealed] = useState<boolean>(false);

  // Global Central Synced Timer System
  const [timeLeft, setTimeLeft] = useState<number>(300); // 5 mins
  const [overtimeSecs, setOvertimeSecs] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Round 2 candidate choices state tracker (shared with projector)
  const [quizChoices, setQuizChoices] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [quizCurrentIdx, setQuizCurrentIdx] = useState<number>(0);

  // Local Clock inside control headers
  const [localTime, setLocalTime] = useState<string>('');

  useEffect(() => {
    const clock = setInterval(() => {
      const now = new Date();
      setLocalTime(now.toLocaleTimeString('vi-VN'));
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  // Save teams cache to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('AN_VINH_CONTEST_TEAMS', JSON.stringify(teams));
    } catch (e) {
      console.error('Không thể lưu trạng thái đội thi vào localStorage:', e);
    }
  }, [teams]);

  // Central Timer ticking controller
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // If Round 3, count UP into overtime
            if (activeTab === ActiveRoundTab.ROUND3) {
              setOvertimeSecs(over => {
                const nextOver = over + 1;
                if (nextOver === 1 || nextOver === 31 || nextOver === 61) {
                  playSound.warning();
                }
                return nextOver;
              });
              return 0;
            } else {
              // Finish ticking for Round 1 or Round 2
              setTimerRunning(false);
              playSound.warning();
              return 0;
            }
          }
          // Tick sound inside last 10 seconds
          if (prev <= 11) {
            playSound.tick();
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning, activeTab]);

  // On shifting round tabs, reset timer states to standard
  const handleTabChange = (targetTab: ActiveRoundTab) => {
    setActiveTab(targetTab);
    setTimerRunning(false);
    setOvertimeSecs(0);
    setShowAnswer(false);
    
    if (targetTab === ActiveRoundTab.ROUND1) {
      setTimeLeft(300); // 5 mins
    } else if (targetTab === ActiveRoundTab.ROUND2) {
      setTimeLeft(180); // 3 mins
      setQuizChoices({});
      setQuizCurrentIdx(0);
    } else if (targetTab === ActiveRoundTab.ROUND3) {
      setTimeLeft(300); // 5 mins
    }
  };

  // Synchronize when active team or active tab changes
  useEffect(() => {
    const activeTeam = teams.find(t => t.id === activeTeamId);
    if (activeTeam) {
      if (activeTab === ActiveRoundTab.ROUND2) {
        if (activeTeam.currentSetId !== undefined) {
          setSelectedSet(activeTeam.currentSetId);
          setQuizRevealed(true);
        } else {
          setQuizRevealed(false);
        }
        setQuizChoices({});
        setQuizCurrentIdx(0);
        setShowAnswer(false);
        setTimerRunning(false);
        setTimeLeft(180);
      } else if (activeTab === ActiveRoundTab.ROUND1) {
        setTimerRunning(false);
        setTimeLeft(300);
      } else if (activeTab === ActiveRoundTab.ROUND3) {
        setTimerRunning(false);
        setTimeLeft(300);
        setOvertimeSecs(0);
        if (activeTeam.currentSituationId !== undefined) {
          setSelectedSituationId(activeTeam.currentSituationId);
          setSitRevealed(true);
        } else {
          setSitRevealed(false);
        }
        setShowAnswer(false);
      }
    } else {
      setQuizRevealed(false);
      setSitRevealed(false);
    }
  }, [activeTeamId, activeTab]);

  // Score save callback
  const handleSaveTeamScores = (
    teamId: string,
    roundData: {
      round1?: number;
      round2?: number;
      round3?: number;
      overtimeMinutes?: number;
      deduction?: number;
    }
  ) => {
    setTeams(prev =>
      prev.map(team => {
        if (team.id === teamId) {
          return {
            ...team,
            scores: {
              ...team.scores,
              ...roundData
            },
            currentSetId: activeTab === ActiveRoundTab.ROUND2 ? selectedSet : team.currentSetId,
            currentSituationId: activeTab === ActiveRoundTab.ROUND3 ? selectedSituationId : team.currentSituationId
          };
        }
        return team;
      })
    );
  };

  // Add/Delete/Edit operations
  const handleAddTeam = (name: string, rep: string) => {
    const newTeam: Team = {
      id: `team-${Date.now()}`,
      name,
      representative: rep,
      scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 }
    };
    setTeams(prev => [...prev, newTeam]);
  };

  const handleDeleteTeam = (id: string) => {
    setTeams(prev => prev.filter(t => t.id !== id));
    if (activeTeamId === id) setActiveTeamId('');
  };

  const handleEditTeam = (id: string, name: string, rep: string) => {
    setTeams(prev =>
      prev.map(t => (t.id === id ? { ...t, name, representative: rep } : t))
    );
  };

  const handleResetAllScores = () => {
    setTeams(prev =>
      prev.map(t => ({
        ...t,
        scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 },
        currentSetId: undefined,
        currentSituationId: undefined
      }))
    );
    setSelectedSet(1);
    setSelectedSituationId(1);
    setQuizChoices({});
    setQuizCurrentIdx(0);
    setShowAnswer(false);
    setQuizRevealed(false);
    setSitRevealed(false);
    setTimerRunning(false);
    setOvertimeSecs(0);
    // Reset timer to appropriate default depending on the active tab
    if (activeTab === ActiveRoundTab.ROUND2) {
      setTimeLeft(180);
    } else {
      setTimeLeft(300);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf6] flex flex-col justify-between font-serif leading-relaxed text-slate-800">
      
      {/* 1. EMBELLISHED VIETNAMESE STATE PARTY BANNER */}
      <header className="relative bg-gradient-to-r from-[#991b1b] via-[#d92222] to-[#7f1d1d] text-white shadow-xl border-b-4 border-amber-400 overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-red-950/10 pointer-events-none" />
        
        {/* Banner core graphics / Custom Logo or Hammer & Sickle symbol visual */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-amber-300 to-yellow-500 rounded-full border-3 border-amber-300 overflow-hidden text-center flex items-center justify-center font-sans font-black text-5xl text-red-950 shadow-xl select-none z-10">
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="w-full h-full object-cover animate-fade-in" referrerPolicy="no-referrer" />
          ) : (
            "☭"
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between items-center relative z-10 gap-3">
          
          <div className="text-center sm:text-left sm:pl-24">
            <span className="block text-[10px] font-bold text-amber-350 tracking-[0.25em] h-4 mb-0.5 font-sans uppercase bg-red-950/40 px-2.5 py-0.5 rounded-md border border-red-800/60 max-w-fit mx-auto sm:mx-0">
              Đảng Cộng Sản Việt Nam Quang Vinh Muôn Năm
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-black uppercase text-amber-300 tracking-wide drop-shadow-md">
              Hội Thi “Bí Thư Chi Bộ Giỏi” Xã An Vinh
            </h1>
            <p className="text-xs sm:text-xs text-amber-200 mt-0.5 tracking-wider font-semibold font-sans uppercase">
              Ban Tổ Chức Hội Thi • Lần Thứ I • Năm 2026
            </p>
          </div>

          {/* Clock and Projector mode togglers */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-sans">
            <div className="bg-red-950/40 p-1.5 px-3 rounded-lg border border-red-800/40 text-center min-w-28 font-mono text-xs hidden md:block select-none">
              <span className="block text-[9px] text-amber-400 opacity-80 uppercase font-sans font-bold tracking-widest">Hệ thống</span>
              <span className="font-extrabold text-[#FFF] tracking-widest">{localTime || "10:01:03"}</span>
            </div>

            {/* BTC CONFIGURATION BUTTON */}
            <button
              onClick={() => setConfigOpen(true)}
              className="px-3.5 py-2.5 bg-amber-500 hover:bg-amber-600 hover:scale-102 text-red-955 font-black rounded-xl text-xs flex items-center gap-1.5 shadow-lg transition-all transform active:scale-98 cursor-pointer border border-amber-300"
            >
              <span>⚙️</span>
              Cấu Hình Lô-gô & Đề Thi
            </button>

            {/* HIGH-IMPACT: FULLSCREEN PROJECTOR TOGGLER */}
            <button
              onClick={() => setProjectorOpen(true)}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 hover:scale-102 hover:shadow-rose-50 hover:shadow-rose-600/30 text-white font-black rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all transform active:scale-98 cursor-pointer"
            >
              <Tv className="w-4 h-4 text-white" />
              Màn hình Trình chiếu (Projector)
            </button>

            <button
              onClick={() => playSound.fanfare()}
              className="p-2.5 bg-indigo-950/60 hover:bg-indigo-950/80 rounded-xl text-amber-350 border border-indigo-800 transition-all cursor-pointer"
              title="Nhạc chào mừng"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* 2. DYNAMIC WORKSPACE / COMMAND DESK */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: ACTIVE TEAMS MONITOR (3 UNITS WIDGET) */}
        <div className="lg:col-span-3 bg-white p-5 rounded-2xl shadow-md border border-slate-100 space-y-4">
          <div className="border-b pb-3 border-slate-100">
            <h3 className="font-bold text-indigo-950 text-sm flex items-center gap-1.5 font-serif uppercase tracking-wider">
              <Users className="w-4 h-4 text-indigo-600" />
              Danh Sách Đội Thi ({teams.length})
            </h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Nhấp để gán làm ứng viên thi đấu hiện tại</p>
          </div>

          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1 font-sans">
            {teams.map((team) => {
              const total = team.scores.round1 + team.scores.round2 + Math.max(0, team.scores.round3 - team.scores.deduction);
              const isActive = team.id === activeTeamId;

              return (
                <button
                  key={team.id}
                  onClick={() => setActiveTeamId(team.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer flex justify-between items-center ${
                    isActive
                      ? 'bg-red-50 border-red-500 shadow shadow-red-100/60'
                      : 'bg-white hover:bg-red-50/20 border-slate-100 hover:border-red-250'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <span className={`block font-bold truncate text-xs ${isActive ? 'text-red-950 font-black' : 'text-slate-800'}`}>
                      {team.name}
                    </span>
                    <span className="block text-[10px] text-slate-400 truncate italic">
                      {team.representative}
                    </span>
                  </div>
                  
                  <div className="shrink-0 text-right">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider font-sans">Tổng</span>
                    <span className={`block text-sm font-black font-mono leading-none mt-0.5 ${isActive ? 'text-red-700 text-base font-black' : 'text-slate-700'}`}>
                      {total}đ
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/50 text-[10px] text-slate-500 leading-normal space-y-1">
            <strong>Hướng dẫn nhanh:</strong> <br />
            1. Chọn một <strong>Đội thi</strong> ở danh sách trên. <br />
            2. Đi qua các <strong>Vòng 1, 2, 3</strong> ở bên phải. <br />
            3. Chạy đồng hồ tính giờ và tích điểm. <br />
            4. Nhấp <strong>Trình chiếu</strong> để hiển thị khán giả.
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE TABS & TEST AREAS */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Main workspace rounded tab selectors */}
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-150 flex flex-wrap gap-1 font-sans">
            <button
              onClick={() => handleTabChange(ActiveRoundTab.INTRO)}
              className={`flex-1 min-w-[120px] py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === ActiveRoundTab.INTRO
                  ? 'bg-red-700 text-white shadow shadow-red-100/80'
                  : 'text-slate-500 hover:bg-red-55 hover:text-red-600'
              }`}
            >
              <FileText className="w-4 h-4" />
              Thể lệ & Slide mở màn
            </button>
            <button
              onClick={() => handleTabChange(ActiveRoundTab.ROUND1)}
              className={`flex-1 min-w-[120px] py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === ActiveRoundTab.ROUND1
                  ? 'bg-red-700 text-white shadow shadow-red-100/80'
                  : 'text-slate-500 hover:bg-red-55 hover:text-red-600'
              }`}
            >
              <Award className="w-4 h-4" />
              Vòng 1: Chào Hỏi
            </button>
            <button
              onClick={() => handleTabChange(ActiveRoundTab.ROUND2)}
              className={`flex-1 min-w-[120px] py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === ActiveRoundTab.ROUND2
                  ? 'bg-red-700 text-white shadow shadow-red-100/80'
                  : 'text-slate-500 hover:bg-red-55 hover:text-red-600'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Vòng 2: Trắc Nghiệm
            </button>
            <button
              onClick={() => handleTabChange(ActiveRoundTab.ROUND3)}
              className={`flex-1 min-w-[120px] py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === ActiveRoundTab.ROUND3
                  ? 'bg-red-700 text-white shadow shadow-red-100/80'
                  : 'text-slate-500 hover:bg-red-55 hover:text-red-600'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Vòng 3: Tình Huống
            </button>
            <button
              onClick={() => handleTabChange(ActiveRoundTab.SCOREBOARD)}
              className={`flex-1 min-w-[120px] py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === ActiveRoundTab.SCOREBOARD
                  ? 'bg-red-700 text-white shadow shadow-red-100/80'
                  : 'text-slate-500 hover:bg-red-55 hover:text-red-600'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Bảng điểm / Thống kê
            </button>
          </div>

          {/* ACTIVE SCREEN WORKSPACE WINDOW */}
          <div className="bg-transparent">
            {activeTab === ActiveRoundTab.INTRO && (
              <IntroductionSlide onPlayFanfare={() => playSound.fanfare()} />
            )}

            {activeTab === ActiveRoundTab.ROUND1 && (
              <Round1Intro
                teams={teams}
                activeTeamId={activeTeamId}
                onSelectTeam={setActiveTeamId}
                onSaveScore={(id, data) => handleSaveTeamScores(id, data)}
                timeLeft={timeLeft}
                setTimeLeft={setTimeLeft}
                isRunning={timerRunning}
                setIsRunning={setTimerRunning}
              />
            )}

            {activeTab === ActiveRoundTab.ROUND2 && (
              <Round2Quiz
                teams={teams}
                activeTeamId={activeTeamId}
                onSelectTeam={setActiveTeamId}
                onSaveScore={(id, data) => handleSaveTeamScores(id, data)}
                selectedSet={selectedSet}
                setSelectedSet={setSelectedSet}
                choices={quizChoices}
                setChoices={setQuizChoices}
                currentIdx={quizCurrentIdx}
                setCurrentIdx={setQuizCurrentIdx}
                showAnswer={showAnswer}
                setShowAnswer={setShowAnswer}
                timeLeft={timeLeft}
                setTimeLeft={setTimeLeft}
                isRunning={timerRunning}
                setIsRunning={setTimerRunning}
                quizRevealed={quizRevealed}
                setQuizRevealed={setQuizRevealed}
              />
            )}

            {activeTab === ActiveRoundTab.ROUND3 && (
              <Round3Situations
                teams={teams}
                activeTeamId={activeTeamId}
                onSelectTeam={setActiveTeamId}
                onSaveScore={(id, data) => handleSaveTeamScores(id, data)}
                selectedSitId={selectedSituationId}
                setSelectedSitId={setSelectedSituationId}
                timeLeft={timeLeft}
                setTimeLeft={setTimeLeft}
                isRunning={timerRunning}
                setIsRunning={setTimerRunning}
                overtimeSecs={overtimeSecs}
                setOvertimeSecs={setOvertimeSecs}
                showAnswer={showAnswer}
                setShowAnswer={setShowAnswer}
                sitRevealed={sitRevealed}
                setSitRevealed={setSitRevealed}
              />
            )}

            {activeTab === ActiveRoundTab.SCOREBOARD && (
              <Scoreboard
                teams={teams}
                onResetAllScores={handleResetAllScores}
                onAddTeam={handleAddTeam}
                onDeleteTeam={handleDeleteTeam}
                onEditTeam={handleEditTeam}
              />
            )}
          </div>

        </div>

      </main>

      {/* 3. APP FOOTER */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-5 px-6 font-mono text-[10px] text-center w-full mt-10 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>Hội thi "Bí thư chi bộ giỏi" lần thứ I xã An Vinh © 2026</span>
          <span className="uppercase tracking-widest text-slate-500">
            Phần Mềm Trình Chiếu / Quản Lý Số Hóa Chuyên Sâu • Gia Lai 2026
          </span>
        </div>
      </footer>

      {/* 4. SYNCED EXPERIMENT: REALTIME AUDIENCE PROJECTOR PORTAL MODAL */}
      <ProjectorView
        isOpen={projectorOpen}
        onClose={() => setProjectorOpen(false)}
        activeTab={activeTab}
        teams={teams}
        activeTeamId={activeTeamId}
        selectedSet={selectedSet}
        selectedSituationId={selectedSituationId}
        showAnswer={showAnswer}
        timeLeft={timeLeft}
        overtimeSecs={overtimeSecs}
        isRunning={timerRunning}
        choices={quizChoices}
        currentIdx={quizCurrentIdx}
        quizRevealed={quizRevealed}
        sitRevealed={sitRevealed}
        logoUrl={logoUrl}
      />

      {/* 5. SYSTEM SYSTEM CONFIGURATION MODAL */}
      <SystemConfigModal
        isOpen={configOpen}
        onClose={() => setConfigOpen(false)}
        logoUrl={logoUrl}
        setLogoUrl={setLogoUrl}
        teams={teams}
        setTeams={setTeams}
        onResetAllScores={handleResetAllScores}
      />

    </div>
  );
}
