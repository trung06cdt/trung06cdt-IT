import React, { useState } from 'react';
import { Award, Trophy, Info, RefreshCw, BarChart2, ListOrdered, Sparkles, Plus, Edit2, Trash2 } from 'lucide-react';
import { Team } from '../types';
import { playSound } from '../utils/audio';

interface ScoreboardProps {
  teams: Team[];
  onResetAllScores: () => void;
  onAddTeam: (name: string, rep: string) => void;
  onDeleteTeam: (id: string) => void;
  onEditTeam: (id: string, name: string, rep: string) => void;
}

export default function Scoreboard({
  teams,
  onResetAllScores,
  onAddTeam,
  onDeleteTeam,
  onEditTeam,
}: ScoreboardProps) {
  // Sorting & display states
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamRep, setNewTeamRep] = useState('');
  
  // Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editRep, setEditRep] = useState('');

  const [activeViewMode, setActiveViewMode] = useState<'table' | 'chart'>('table');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Logic to process, calculate total rules and sort rankings
  // Rule for tie breakers specified in PDF:
  // - "Xếp hạng thành tích: lấy điểm từ cao xuống thấp. Nếu có điểm bằng nhau thì thí sinh nào bị điểm trừ nhiều hơn thì xếp hạng thấp hơn. Nếu vẫn bằng nhau cả điểm tổng và điểm trừ thì do BTC xem xét..."
  // - Total Points = Round 1 + Round 2 + (Round 3 - deductions)
  const getProcessedTeams = () => {
    return teams.map(team => {
      const r1 = team.scores.round1;
      const r2 = team.scores.round2;
      const r3_base = team.scores.round3;
      const ded = team.scores.deduction;
      const r3_final = Math.max(0, r3_base - ded);
      const total = r1 + r2 + r3_final;
      
      return {
        ...team,
        r1,
        r2,
        r3_final,
        ded,
        total,
      };
    }).sort((a, b) => {
      if (b.total !== a.total) {
        return b.total - a.total; // highest total first
      }
      // If totals are equal, the one with MORE deductions (bị điểm trừ nhiều hơn) gets ranked LOWER.
      // E.g. less deductions gets ranked higher: a.ded - b.ded (ascending order of deductions)
      return a.ded - b.ded;
    });
  };

  const sortedTeams = getProcessedTeams();

  const handleCreateTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim() || !newTeamRep.trim()) return;
    onAddTeam(newTeamName.trim(), newTeamRep.trim());
    setNewTeamName('');
    setNewTeamRep('');
    setShowAddForm(false);
    playSound.correct();
  };

  const startEditing = (team: Team) => {
    setEditingId(team.id);
    setEditName(team.name);
    setEditRep(team.representative);
  };

  const saveEdit = (id: string) => {
    if (!editName.trim() || !editRep.trim()) return;
    onEditTeam(id, editName.trim(), editRep.trim());
    setEditingId(null);
    playSound.correct();
  };

  const triggerResetAll = () => {
    onResetAllScores();
    playSound.warning();
  };

  // Find the highest score to draw proportional charts relative to max points (100)
  const maxContestScore = 100;

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      {/* Upper summary block */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif text-indigo-900 flex items-center gap-2">
            <Trophy className="w-5.5 h-5.5 text-amber-500" />
            THỐNG KÊ KẾT QUẢ CHUNG CUỘC
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Xếp hạng thực tế dựa trên điểm tổng 3 vòng và quy tắc giải quyết bằng điểm trừ (thể lệ mục 4.3).
          </p>
        </div>

        {/* Action controllers */}
        <div className="flex gap-2.5 w-full md:w-auto">
          {/* View toggle */}
          <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex shrink-0">
            <button
              onClick={() => setActiveViewMode('table')}
              className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1 transition-all pointer-events-auto cursor-pointer ${
                activeViewMode === 'table' ? 'bg-white shadow text-indigo-950' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              Bảng điểm
            </button>
            <button
              onClick={() => setActiveViewMode('chart')}
              className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1 transition-all pointer-events-auto cursor-pointer ${
                activeViewMode === 'chart' ? 'bg-white shadow text-indigo-950' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              Biểu đồ trực quan
            </button>
          </div>

          {/* Quick Add Team toggler */}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3.5 py-1 text-xs bg-indigo-605 hover:bg-indigo-700 text-white font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm đội thi
          </button>

          {/* Danger trigger */}
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="p-1 px-3.5 bg-red-55 border-2 border-red-200/80 hover:bg-red-100 text-[#d92222] font-black rounded-lg transition-all text-xs flex items-center gap-1 shrink-0 cursor-pointer shadow-sm hover:scale-102"
              title="Đặt lại toàn bộ điểm số và làm sáng lại toàn bộ câu hỏi/tình huống"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Đặt lại Hội thi
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-red-100 border-2 border-red-300 p-1 px-2.5 rounded-lg animate-fade-in shrink-0 font-sans">
              <span className="text-[10px] font-bold text-red-950 uppercase shrink-0">Xóa sạch điểm & đề?</span>
              <button
                onClick={() => {
                  triggerResetAll();
                  setShowResetConfirm(false);
                }}
                type="button"
                className="bg-[#d92222] hover:bg-red-800 text-white text-[9px] font-bold py-1 px-2 rounded-md transition-all cursor-pointer shadow"
              >
                Nhất trí
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                type="button"
                className="bg-white hover:bg-slate-200 text-slate-700 border border-slate-350 text-[9px] font-bold py-1 px-1.5 rounded-md transition-all cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Form: Add Team */}
      {showAddForm && (
        <form onSubmit={handleCreateTeamSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-4 items-end animate-slice-down">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Tên Đơn Vị (Chi bộ/Đảng bộ)</label>
            <input
              type="text"
              required
              placeholder="VD: Chi bộ Thôn 1..."
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Họ Tên Thí Sinh (Đồng chí Bí thư)</label>
            <input
              type="text"
              required
              placeholder="VD: Nguyễn Văn Hùng..."
              value={newTeamRep}
              onChange={(e) => setNewTeamRep(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs cursor-pointer transition-all text-center"
            >
              Lưu đơn vị mới
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700 text-xs font-bold transition-all"
            >
              Hủy
            </button>
          </div>
        </form>
      )}

      {/* RENDER VIEW PORTAL: TABLE OR CHART */}
      {sortedTeams.length === 0 ? (
        <div className="bg-white p-12 text-center text-slate-400 text-sm border rounded-2xl italic">
          Chưa có đội thi nào trong hệ thống. Hãy nhấp "Thêm đội thi" để đăng ký.
        </div>
      ) : activeViewMode === 'table' ? (
        
        /* VIEW 1: ELEGANT SCOREBOARD TABLE */
        <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse text-left text-sm text-slate-600">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-5 py-3 text-center w-16">Hạng</th>
                  <th className="px-5 py-3">Chi Bộ / Thí sinh</th>
                  <th className="px-5 py-3 text-center">V1 (Chào hỏi)</th>
                  <th className="px-5 py-3 text-center">V2 (Trắc nghiệm)</th>
                  <th className="px-5 py-3 text-center">V3 (Thuyết trình)</th>
                  <th className="px-5 py-3 text-center text-slate-700">Điểm Trực Tiếp</th>
                  <th className="px-5 py-3 text-center text-rose-700">Điểm Trừ V3</th>
                  <th className="px-5 py-3 text-center text-indigo-950 font-extrabold bg-indigo-50/30">Tổng điểm</th>
                  <th className="px-5 py-3 text-right w-24">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedTeams.map((team, index) => {
                  const isEditing = editingId === team.id;
                  
                  // Medal colors decoration
                  let rankBadge = <span className="font-bold text-slate-500 font-mono">#{index + 1}</span>;
                  if (index === 0) {
                    rankBadge = <span className="p-1 px-2.5 bg-yellow-100 text-yellow-800 font-black rounded-lg text-xs inline-flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-yellow-600" /> Nhất</span>;
                  } else if (index === 1) {
                    rankBadge = <span className="p-1 px-2.5 bg-slate-100 text-slate-800 font-black rounded-lg text-xs inline-flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-slate-500" /> Nhì</span>;
                  } else if (index === 2) {
                    rankBadge = <span className="p-1 px-2.5 bg-orange-100 text-orange-800 font-black rounded-lg text-xs inline-flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-orange-600" /> Ba</span>;
                  }

                  return (
                    <tr key={team.id} className="hover:bg-slate-50/40 transition-all font-medium text-slate-800">
                      
                      {/* Rank Indicator */}
                      <td className="px-5 py-4 text-center">{rankBadge}</td>
                      
                      {/* Name editor inline */}
                      <td className="px-5 py-4">
                        {isEditing ? (
                          <div className="flex flex-col gap-2 w-full max-w-sm">
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="px-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 font-bold focus:outline-none"
                            />
                            <input
                              type="text"
                              value={editRep}
                              onChange={(e) => setEditRep(e.target.value)}
                              className="px-2 py-0.5 bg-white border border-slate-300 rounded text-[11px] text-slate-500 focus:outline-none"
                            />
                          </div>
                        ) : (
                          <div>
                            <span className="block font-bold text-slate-800">{team.name}</span>
                            <span className="block text-xs text-slate-400 mt-0.5 italic">{team.representative}</span>
                          </div>
                        )}
                      </td>

                      {/* Vol 1 */}
                      <td className="px-5 py-4 text-center text-slate-700 font-semibold">{team.r1}đ</td>
                      
                      {/* Vol 2 */}
                      <td className="px-5 py-4 text-center text-slate-700 font-semibold">{team.r2}đ</td>
                      
                      {/* Vol 3 */}
                      <td className="px-5 py-4 text-center text-slate-700 font-semibold">{team.scores.round3}đ</td>
                      
                      {/* Final Round 3 score after deduction */}
                      <td className="px-5 py-4 text-center text-indigo-950 font-bold">{team.r3_final}đ</td>

                      {/* Deduction points */}
                      <td className="px-5 py-4 text-center font-bold text-rose-600">
                        {team.ded > 0 ? `-${team.ded}đ` : '0đ'}
                      </td>

                      {/* Total score highlighting */}
                      <td className="px-5 py-4 text-center font-extrabold text-base text-indigo-950 bg-indigo-50/20">
                        {team.total} / 100đ
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right">
                        <div className="flex gap-2.5 justify-end">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => saveEdit(team.id)}
                                className="px-2 py-0.5 bg-emerald-600 text-white rounded text-xs font-bold hover:bg-emerald-700"
                              >
                                Lưu
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="px-2 py-0.5 bg-slate-200 text-slate-700 rounded text-xs font-bold hover:bg-slate-300"
                              >
                                Hủy
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startEditing(team)}
                                className="p-1 text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
                                title="Sửa tên"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm(`Xóa đội thi: ${team.name}?`)) {
                                    onDeleteTeam(team.id);
                                    playSound.warning();
                                  }
                                }}
                                className="p-1 text-slate-400 hover:text-rose-600 transition-all cursor-pointer"
                                title="Xóa"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        
        /* VIEW 2: HIGH-FIDELITY CUSTOM RESPONSIBLE VISUAL BAR CHARTS */
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-6">
          <h4 className="font-bold text-slate-700 flex items-center gap-1.5 text-sm border-b pb-3">
            <BarChart2 className="w-4 h-4 text-red-700" />
            Biểu Đồ So Sánh Điểm Số Tổng Sắp Của Các Đơn Vị (Thang Điểm 100)
          </h4>

          <div className="space-y-5">
            {sortedTeams.map((team, index) => {
              // Calculate percent of standard score
              const percentage = Math.min(100, Math.max(0, (team.total / maxContestScore) * 100));
              
              // Color themes for bars based on ranks
              let barColor = "bg-gradient-to-r from-indigo-650 to-indigo-500 shadow-indigo-100";
              if (index === 0) {
                barColor = "bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-400 shadow-yellow-100";
              } else if (index === 1) {
                barColor = "bg-gradient-to-r from-slate-500 via-zinc-400 to-slate-400 shadow-slate-100";
              } else if (index === 2) {
                barColor = "bg-gradient-to-r from-amber-700 to-orange-600 shadow-orange-100";
              }

              return (
                <div key={team.id} className="space-y-1.5">
                  
                  {/* Metadata labels */}
                  <div className="flex justify-between items-end text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-slate-100 text-slate-600 flex items-center justify-center font-mono font-black text-[10px]">
                        {index + 1}
                      </span>
                      {team.name}
                      <span className="text-slate-400 font-normal italic">({team.representative})</span>
                    </span>
                    <span className="font-black text-rose-950 font-mono text-sm">
                      {team.total} / 100đ
                    </span>
                  </div>

                  {/* Horizontal visual bar */}
                  <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden border border-slate-200/50 p-[1px] relative shadow-inner">
                    <div
                      style={{ width: `${percentage}%` }}
                      className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${barColor}`}
                    />
                    
                    {/* Tick benchmarks inside bar */}
                    <div className="absolute inset-y-0 left-1/4 w-[1px] bg-slate-300/30" />
                    <div className="absolute inset-y-0 left-2/4 w-[1px] bg-slate-300/30" />
                    <div className="absolute inset-y-0 left-3/4 w-[1px] bg-slate-300/30" />
                  </div>

                </div>
              );
            })}
          </div>

          <div className="flex justify-center gap-6 pt-2 border-t text-[10px] text-slate-400 font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-500" /> Vàng (Hạng 1)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-zinc-400" /> Bạc (Hạng 2)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-orange-700" /> Đồng (Hạng 3)</span>
          </div>

        </div>

      )}

      {/* Scoreboard rules reminder */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-start gap-3 text-xs leading-relaxed text-slate-500">
        <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-700 block gap-1 mb-0.5">Cơ chế tự động xếp hạng & Phân cấp bằng điểm trừ:</strong>
          Hệ thống tuân thủ chặt chẽ nguyên tắc của thể lệ quy định tại Mục 4.3: Nếu tổng điểm trùng nhau, thí sinh nào có <strong>tổng điểm bị trừ nhiều hơn</strong> sẽ tự động xếp ở <strong>thứ hạng thấp hơn</strong>. Nếu toàn bộ điểm tổng và điểm trừ đều bằng nhau, Ban Giám khảo sẽ trao đổi trực tiếp để đưa ra quyết định cuối cùng.
        </div>
      </div>

    </div>
  );
}
