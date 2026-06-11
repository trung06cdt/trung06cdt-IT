import React, { useState, useEffect } from 'react';
import { X, Upload, Save, HelpCircle, FileText, RefreshCw, Trash2, ShieldAlert, Download, Plus, Check } from 'lucide-react';
import { Team, Question } from '../types';
import { QUESTION_BANK } from '../data/questions';

interface SystemConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  logoUrl: string;
  setLogoUrl: (url: string) => void;
  teams: Team[];
  setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
  onResetAllScores: () => void;
}

export default function SystemConfigModal({
  isOpen,
  onClose,
  logoUrl,
  setLogoUrl,
  teams,
  setTeams,
  onResetAllScores,
}: SystemConfigModalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'logo' | 'teams' | 'questions'>('logo');
  const [teamsText, setTeamsText] = useState('');
  const [questionsText, setQuestionsText] = useState('');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [showModalResetConfirm, setShowModalResetConfirm] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Load current teams to text
      const lines = teams.map(t => `${t.name}, ${t.representative}`).join('\n');
      setTeamsText(lines);

      // Load custom questions text if any
      const cached = localStorage.getItem('AN_VINH_CUSTOM_QUESTIONS');
      if (cached) {
        try {
          const parsed = JSON.parse(cached) as Question[];
          const qText = parsed.map(q => {
            return `Câu ${q.id}: ${q.questionText}\nA. ${q.options.A}\nB. ${q.options.B}\nC. ${q.options.C}\nD. ${q.options.D}\nĐáp án đúng: ${q.correctAnswer}`;
          }).join('\n\n');
          setQuestionsText(qText);
        } catch (e) {
          setQuestionsText('');
        }
      } else {
        // Show template
        const template = QUESTION_BANK.slice(0, 3).map(q => {
          return `Câu ${q.id}: ${q.questionText}\nA. ${q.options.A}\nB. ${q.options.B}\nC. ${q.options.C}\nD. ${q.options.D}\nĐáp án đúng: ${q.correctAnswer}`;
        }).join('\n\n');
        setQuestionsText(template);
      }
    }
  }, [isOpen, teams]);

  if (!isOpen) return null;

  const showMsg = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  // Logo handlers with HTML Canvas compression & safe try-catch storage to prevent QuotaExceededError
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        
        // Compress/resize the image using HTML Canvas before saving
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 256;
          const MAX_HEIGHT = 256;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round((height * MAX_WIDTH) / width);
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round((width * MAX_HEIGHT) / height);
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            // Export image as jpeg with 0.8 quality to keep file size extremely small (~10-30KB)
            const compressed = canvas.toDataURL('image/jpeg', 0.8);
            setLogoUrl(compressed);
            try {
              localStorage.setItem('AN_VINH_APP_LOGO', compressed);
              showMsg('Tải lên và tối ưu kích thước ảnh logo thành công!');
            } catch (error) {
              console.error('Không thể lưu logo vào localStorage:', error);
              showMsg('Bộ nhớ trình duyệt đầy, logo mới chỉ được hiển thị tạm thời!', 'error');
            }
          } else {
            // Fallback if canvas context is unavailable
            setLogoUrl(base64);
            try {
              localStorage.setItem('AN_VINH_APP_LOGO', base64);
              showMsg('Tải lên ảnh logo thành công!');
            } catch (error) {
              console.error('Không thể lưu logo vào localStorage:', error);
              showMsg('Bộ nhớ trình duyệt đầy, logo mới chỉ được hiển thị tạm thời!', 'error');
            }
          }
        };
        img.onerror = () => {
          setLogoUrl(base64);
          try {
            localStorage.setItem('AN_VINH_APP_LOGO', base64);
            showMsg('Tải lên ảnh logo thành công!');
          } catch (error) {
            console.error('Không thể lưu logo vào localStorage:', error);
            showMsg('Kích thước ảnh quá lớn và bộ nhớ trình duyệt đầy!', 'error');
          }
        };
        img.src = base64;
      };
      reader.readAsDataURL(file);
    }
  };

  const resetLogo = () => {
    setLogoUrl('');
    localStorage.removeItem('AN_VINH_APP_LOGO');
    showMsg('Đã khôi phục logo mặc định!');
  };

  // Teams parser
  const parseTeams = () => {
    const lines = teamsText.split('\n');
    const parsed: Team[] = [];
    let idx = 1;

    for (let line of lines) {
      line = line.trim();
      if (!line) continue;

      let name = line;
      let rep = 'Đại diện Chi bộ';

      // split by common delimiters
      const splitters = [',', ';', '\t', '|', '-'];
      for (const spr of splitters) {
        if (line.includes(spr)) {
          const parts = line.split(spr);
          name = parts[0].trim();
          rep = parts.slice(1).join(spr).trim();
          break;
        }
      }

      parsed.push({
        id: `team-custom-${idx++}-${Date.now()}`,
        name,
        representative: rep,
        scores: { round1: 0, round2: 0, round3: 0, overtimeMinutes: 0, deduction: 0 }
      });
    }

    if (parsed.length === 0) {
      showMsg('Nội dung nhập trống hoặc không hợp lệ!', 'error');
      return;
    }

    setTeams(parsed);
    showMsg(`Đã cập nhật danh sách gồm ${parsed.length} chi bộ thi đấu!`);
  };

  const resetTeamsDefault = () => {
    localStorage.removeItem('AN_VINH_CONTEST_TEAMS');
    window.location.reload(); // Quick restore
  };

  // Questions parser
  const parseQuestions = () => {
    const text = questionsText.trim();
    if (!text) {
      showMsg('Chưa nhập văn bản bộ câu hỏi!', 'error');
      return;
    }

    let parsedQuestions: Question[] = [];

    // Check if it looks like JSON array
    if (text.startsWith('[') && text.endsWith(']')) {
      try {
        const json = JSON.parse(text);
        if (Array.isArray(json) && json.length > 0 && json[0].questionText) {
          parsedQuestions = json;
        }
      } catch (e) {
        showMsg('Định dạng JSON lỗi, hãy kiểm tra lại dấu ngoặc kép hoặc dấu phẩy!', 'error');
        return;
      }
    } else {
      // Natural text parser
      const blocks = text.split(/(?:Câu|Question)\s*\d+[\.\:\-\s]*/i);
      let count = 1;

      for (const block of blocks) {
        const trimmed = block.trim();
        if (!trimmed) continue;

        const lines = trimmed.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length < 3) continue;

        const questionText = lines[0];
        const options: Record<string, string> = { A: '', B: '', C: '', D: '' };
        let correctAnswer: 'A' | 'B' | 'C' | 'D' = 'A';

        for (let i = 1; i < lines.length; i++) {
          const line = lines[i];

          // Match answer Option: A. xxx, B) xxx
          const optMatch = line.match(/^([A-D])[\.\)\-\:\s]+(.*)/i);
          if (optMatch) {
            const key = optMatch[1].toUpperCase();
            options[key] = optMatch[2].trim();
            continue;
          }

          // Match Answer indicator: "Đáp án đúng: A", "Đáp án: B"
          const ansMatch = line.match(/^(?:Đáp\s*án|Đáp\s*án\s*đúng|Correct|Answer)[\s\.\:\-]+([A-D])/i);
          if (ansMatch) {
            correctAnswer = ansMatch[1].toUpperCase() as any;
          }
        }

        // Validate basic consistency
        if (questionText && options.A && options.B) {
          parsedQuestions.push({
            id: count++,
            questionText,
            options: {
              A: options.A,
              B: options.B,
              C: options.C || 'Không có phương án tương ứng',
              D: options.D || 'Không có phương án tương ứng'
            },
            correctAnswer
          });
        }
      }
    }

    if (parsedQuestions.length === 0) {
      showMsg('Không thể nhận diện câu hỏi nào trong văn bản! Định dạng mẫu đúng: "Câu 1: ... \\n A. ... \\n B. ... \\n Đáp án đúng: A"', 'error');
      return;
    }

    try {
      localStorage.setItem('AN_VINH_CUSTOM_QUESTIONS', JSON.stringify(parsedQuestions));
      showMsg(`Nạp thành công ${parsedQuestions.length} câu hỏi tùy chỉnh làm ngân hàng trộn 30 bộ đề!`);
    } catch (e) {
      console.error('Không thể lưu bộ câu hỏi tùy chỉnh vào localStorage:', e);
      showMsg('Không thể lưu bộ câu hỏi vĩnh viễn vì bộ nhớ trình duyệt đầy!', 'error');
    }
  };

  const resetQuestionsDefault = () => {
    localStorage.removeItem('AN_VINH_CUSTOM_QUESTIONS');
    showMsg('Đã khôi phục ngân hàng đề thi mặc định ban đầu!');
    setTimeout(() => window.location.reload(), 1000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] font-serif">
        
        {/* Header bar */}
        <div className="bg-gradient-to-r from-red-800 to-red-950 text-white p-4.5 px-6 flex justify-between items-center shrink-0 border-b-2 border-amber-400">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚙️</span>
            <div>
              <h2 className="text-lg font-black uppercase text-amber-300 tracking-wide font-serif">Cấu hình Hệ thống Ban Tổ Chức</h2>
              <p className="text-[10px] font-sans text-amber-200 opacity-90 tracking-wider font-semibold uppercase">Thay đổi logo, đội chi bộ và đề trắc nghiệm linh động</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 px-2.5 bg-red-900/40 hover:bg-red-900/80 rounded transition-all font-sans font-bold cursor-pointer">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Outer Grid Workspace */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          
          {/* Sider Navigation Tabs */}
          <div className="w-full md:w-56 bg-slate-50 border-r border-slate-200 p-3 flex md:flex-col gap-1.5 shrink-0 grow-0 font-sans">
            <button
              onClick={() => setActiveSubTab('logo')}
              className={`w-full py-2.5 px-4 text-xs font-bold text-left rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeSubTab === 'logo' ? 'bg-red-700 text-white shadow-md shadow-red-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <span>🖼️</span> Logo Góc Trái
            </button>
            <button
              onClick={() => setActiveSubTab('teams')}
              className={`w-full py-2.5 px-4 text-xs font-bold text-left rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeSubTab === 'teams' ? 'bg-red-700 text-white shadow-md shadow-red-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <span>🏛️</span> Chi Bộ Dự Thi
            </button>
            <button
              onClick={() => setActiveSubTab('questions')}
              className={`w-full py-2.5 px-4 text-xs font-bold text-left rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeSubTab === 'questions' ? 'bg-red-700 text-white shadow-md shadow-red-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <span>📝</span> Đề Thi Trắc Nghiệm
            </button>
            
            <div className="hidden md:block mt-auto border-t border-slate-200 pt-4 px-2 text-[10px] text-slate-400 font-sans leading-relaxed">
              <strong>Bản quyền thuộc:</strong> <br />
              Ủy ban nhân dân xã An Vinh <br />
              Năm hội thi 2026.
            </div>
          </div>

          {/* Active Settings Panel */}
          <div className="flex-1 p-6 overflow-y-auto bg-white space-y-6">
            
            {message && (
              <div className={`p-3 rounded-lg text-xs font-sans font-bold text-center border animate-pulse ${
                message.type === 'error' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-emerald-50 text-emerald-800 border-emerald-150'
              }`}>
                {message.text}
              </div>
            )}

            {/* TAB 1: LOGO */}
            {activeSubTab === 'logo' && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-extrabold text-[#d92222] text-sm uppercase">CÀI ĐẶT LOGO BAN TỔ CHỨC</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans leading-relaxed">
                    Tải lên biểu tượng, lô-gô của Đại hội, đơn vị hành chính xã An Vinh hoặc biểu tượng búa liềm của Đảng bộ để thay thế cho biểu tượng Búa Liềm gốc mặc định ở góc trái.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <div className="flex flex-col items-center space-y-3.5">
                    <span className="text-xs text-slate-500 uppercase font-sans font-bold tracking-widest">Xem trước hiện tại</span>
                    
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 border-4 border-amber-300 overflow-hidden shadow-lg flex items-center justify-center font-sans font-black text-5xl text-red-950 p-1">
                      {logoUrl ? (
                         <img src={logoUrl} alt="Preview Logo" className="w-full h-full object-cover" />
                      ) : (
                        "☭"
                      )}
                    </div>
                    
                    <span className="text-[10px] text-slate-400 font-mono italic">
                      {logoUrl ? 'Logo tự tải lên' : 'Logo Búa Liềm mặc định'}
                    </span>
                  </div>

                  <div className="space-y-4 font-sans">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Tải lên từ thiết bị của bạn:</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100 cursor-pointer border p-2 rounded-lg bg-white"
                      />
                    </div>

                    <div className="flex gap-2.5">
                      <button
                        onClick={resetLogo}
                        className="flex-1 py-2 bg-slate-150 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-lg text-xs font-bold transition-all cursor-pointer flex justify-center items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Khôi phục mặc định
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: TEAMS */}
            {activeSubTab === 'teams' && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-extrabold text-[#d92222] text-sm uppercase">NHẬP DANH SÁCH CHI BỘ THAM GIA</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans leading-relaxed">
                    Cho phép dán danh sách chi bộ từ tài liệu của bạn (Word, Excel) hoặc tự gõ vào hệ thống. Mỗi đơn vị nằm trên <strong>một dòng riêng biệt</strong>. Phân tách tên chi bộ và người đại diện bằng dấu phẩy (nếu có).
                  </p>
                </div>

                <div className="space-y-3 font-sans">
                  <div className="rounded-xl border border-slate-200 overflow-hidden">
                    <div className="bg-slate-100 p-2.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider flex justify-between border-b border-slate-200">
                      <span>CÚ PHÁP: [TÊN CHI BỘ], [ĐỒNG CHÍ ĐẠI DIỆN]</span>
                      <span className="text-red-600">Đang có {teams.length} đội</span>
                    </div>
                    <textarea
                      value={teamsText}
                      onChange={(e) => setTeamsText(e.target.value)}
                      rows={10}
                      placeholder="Ví dụ:&#13;Chi bộ Thôn 1, Đồng chí Nguyễn Văn Hùng&#13;Chi bộ Thôn 2, Đồng chí Đinh Kim Giang&#13;Chi bộ Trường học xã An Vinh, Đồng chí Lê Thị Hoa"
                      className="w-full p-4 text-xs font-mono bg-slate-50 focus:bg-white text-slate-800 border-0 focus:ring-0 focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={resetTeamsDefault}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 border border-slate-250"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Khôi phục danh sách góc (30 Chi bộ)
                    </button>
                    
                    <button
                      onClick={parseTeams}
                      className="px-5 py-2 bg-[#d92222] hover:bg-red-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Save className="w-3.5 h-3.5" /> Cập nhật danh sách đội thi
                    </button>
                  </div>

                  {/* MASTER DANGER AREA FOR RESETTING SCORES AND UNLOCKING QUESTIONS */}
                  <div className="mt-8 pt-6 border-t-2 border-red-200/65 bg-red-50/50 p-4.5 rounded-xl border border-red-200">
                    <h5 className="font-extrabold text-red-850 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <span>🚨</span> Vùng Đặt Lại Toàn Diện Hội Thi (Reset Master)
                    </h5>
                    <p className="text-[11px] text-red-900 mt-1.5 leading-relaxed font-sans">
                      Nhấp nút phía dưới để <strong>xóa trắng điểm số về 0</strong> cho tất cả các chi bộ dự thi, đồng thời <strong>khôi phục và làm sáng lại toàn bộ các gói câu hỏi (Vòng 2) và tình huống (Vòng 3)</strong> để bắt đầu một Hội thi mới từ đầu.
                    </p>
                    
                    <div className="mt-4">
                      {!showModalResetConfirm ? (
                        <button
                          onClick={() => setShowModalResetConfirm(true)}
                          type="button"
                          className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Đặt lại toàn bộ điểm số & mở khóa câu hỏi
                        </button>
                      ) : (
                        <div className="bg-red-100 border-2 border-red-300 p-3.5 rounded-lg animate-fade-in text-xs font-bold w-full space-y-3">
                          <div className="text-red-950 font-sans font-black flex items-center gap-1.5">
                            <span>🛑</span> ĐỒNG CHÍ CHẮC CHẮN MUỐN XÓA TOÀN BỘ KẾT QUẢ VÀ LÀM LẠI TỪ ĐẦU?
                          </div>
                          <p className="text-[10px] text-red-900 font-normal font-sans leading-relaxed">
                            Hành động này sẽ xóa sạch điểm số, trạng thái chọn gói đề, và trạng thái chọn tình huống. Toàn bộ câu hỏi sẽ sáng xanh/sáng đỏ trở lại như ban đầu.
                          </p>
                          <div className="flex gap-2.5">
                            <button
                              onClick={() => {
                                onResetAllScores();
                                setShowModalResetConfirm(false);
                                showMsg('Đã đặt lại toàn bộ điểm số, làm sáng/mở khóa lại các gói câu hỏi Vòng 2 & Vòng 3 thành công!');
                              }}
                              type="button"
                              className="bg-red-700 hover:bg-red-800 text-white text-[11px] font-bold py-1.5 px-4 rounded-md transition-all cursor-pointer shadow"
                            >
                              Xác nhận đặt lại từ đầu
                            </button>
                            <button
                              onClick={() => setShowModalResetConfirm(false)}
                              type="button"
                              className="bg-white hover:bg-slate-200 text-slate-700 border border-slate-350 text-[11px] font-bold py-1.5 px-3 rounded-md transition-all cursor-pointer"
                            >
                              Quay lại
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: QUESTIONS */}
            {activeSubTab === 'questions' && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-extrabold text-[#d92222] text-sm uppercase">NẠP NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans leading-relaxed">
                    Dán bộ ngân hàng câu hỏi mới của Đại hội vào đây. Hệ thống sẽ tự động phân tích và trộn thành <strong>30 bộ đề trắc nghiệm ngẫu nhiên, không trùng lặp (mỗi đề 5 câu hỏi)</strong>, hoán vị đáp án A, B, C, D một cách khoa học mà vẫn giữ nguyên vị trí cố định của các lựa chọn an toàn (như: Cả A và B đúng, Tất cả đều sai...).
                  </p>
                </div>

                <div className="space-y-3 font-sans">
                  <div className="rounded-xl border border-slate-200 overflow-hidden">
                    <div className="bg-slate-100 p-2.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 flex justify-between">
                      <span>ĐỊNH DẠNG VĂN BẢN (HOẶC MẢNG JSON)</span>
                      <span className="text-[#d92222] font-black">Mỗi câu 4 lựa chọn</span>
                    </div>
                    <textarea
                      value={questionsText}
                      onChange={(e) => setQuestionsText(e.target.value)}
                      rows={12}
                      placeholder="Mẫu dán câu hỏi:&#13;Câu 1: Đảng viên dự bị có thời gian dự bị là bao lâu?&#13;A. 6 tháng.&#13;B. 12 tháng.&#13;C. 18 tháng.&#13;D. 24 tháng.&#13;Đáp án đúng: B"
                      className="w-full p-4 text-xs font-mono bg-slate-50 focus:bg-white text-slate-800 border-0 focus:ring-0 focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div className="flex justify-between items-center bg-amber-50 border border-amber-200/60 p-3 rounded-lg text-[10px] text-amber-800 leading-normal">
                    <span>
                      📌 <strong>Yêu cầu cú pháp:</strong> Bắt đầu bằng <strong>Câu X:</strong> hoặc <strong>Question X:</strong>. Ghi rõ các ý phương án dưới dạng <strong>A.</strong> , <strong>B.</strong> , <strong>C.</strong> , <strong>D.</strong> trên từng dòng mới. Ghi rõ đáp án đúng ở dòng cuối bằng từ khóa <strong>Đáp án đúng: [Chữ cái]</strong>.
                    </span>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={resetQuestionsDefault}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 border border-slate-250"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Khôi phục 50 câu mặc định BTC
                    </button>
                    
                    <button
                      onClick={parseQuestions}
                      className="px-5 py-2 bg-[#d92222] hover:bg-red-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Save className="w-3.5 h-3.5" /> Nạp & Trộn tự động ngân hàng đề
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
