import React from 'react';
import { Award, BookOpen, Clock, MapPin, ShieldCheck, Shirt, Users, Volume2 } from 'lucide-react';
import { playSound } from '../utils/audio';

interface IntroductionSlideProps {
  onPlayFanfare?: () => void;
}

export default function IntroductionSlide({ onPlayFanfare }: IntroductionSlideProps) {
  const triggerFanfare = () => {
    playSound.fanfare();
    if (onPlayFanfare) onPlayFanfare();
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      {/* Welcome Banner */}
      <div className="relative text-center bg-gradient-to-br from-[#8B0000] to-[#5F0000] text-amber-100 p-8 rounded-2xl shadow-xl border border-amber-500/40 overflow-hidden">
        {/* Subtle decorative background symbols */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400 opacity-5 rounded-full filter blur-xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-300 opacity-5 rounded-full filter blur-2xl"></div>

        <p className="text-sm font-medium tracking-widest text-amber-400 uppercase font-mono mb-2">
          Đảng Cộng Sản Việt Nam • Đảng Bộ Tỉnh Gia Lai
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-300 uppercase tracking-tight leading-snug drop-shadow-md">
          Hội Thi “Bí Thư Chi Bộ Giỏi” Lần I
        </h2>
        <p className="text-lg sm:text-xl font-serif text-amber-200 mt-1 italic">
          Xã An Vinh, Năm 2026
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={triggerFanfare}
            className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-red-950 font-bold rounded-lg transition-transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            Nhạc chào mừng (Fanfare)
          </button>
        </div>
      </div>

      {/* Main Grid: Contest Summary & Regulations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: General Regulations */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 space-y-6">
          <h3 className="text-lg font-bold text-indigo-900 border-b pb-2 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            Thông Tin Chung & Thể Lệ
          </h3>
          
          <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">Địa điểm & Thời gian</strong>
                Hội trường Ủy ban nhân dân xã An Vinh (Thôn 2 An Dũng, xã An Vinh, tỉnh Gia Lai). <br />
                Khai mạc dự kiến: 7 giờ 30 phút ngày 24/06/2026.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Users className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">Đối tượng thi</strong>
                Bí thư hoặc Phó bí thư chi bộ trực thuộc Đảng ủy xã; Bí thư hoặc Phó bí thư Đảng bộ cơ sở xã An Vinh. Mỗi chi bộ cử 01 đồng chí tham gia.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Shirt className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">Trang phục bắt buộc</strong>
                <span className="block mt-1">• <strong>Nam:</strong> Áo sơ mi trắng, quần tây sẫm màu, thắt cà vạt, mang giày hoặc dép quai hậu.</span>
                <span className="block">• <strong>Nữ:</strong> Áo dài truyền thống Việt Nam.</span>
                <span className="block">• <strong>Đảng viên dân tộc thiểu số:</strong> Khuyến khích mặc trang phục truyền thống của dân tộc mình.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Column: Score Breakdown */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 space-y-6">
          <h3 className="text-lg font-bold text-indigo-900 border-b pb-2 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            Cấu Trúc Phần Thi (Tổng 100 Điểm)
          </h3>

          <div className="grid grid-cols-1 gap-4">
            
            {/* Round 1 */}
            <div className="p-3 bg-indigo-50/40 rounded-lg border border-indigo-100/60">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-indigo-950 text-sm">Vòng 1: Thi Chào hỏi</span>
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded-full text-xs">20 Điểm</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Tự giới thiệu bản thân, chức năng, nhiệm vụ của chi bộ đang sinh hoạt. Hình thức linh hoạt (thơ, ca, vè, tiểu phẩm...). Thời gian tối đa <strong>05 phút</strong>.
              </p>
            </div>

            {/* Round 2 */}
            <div className="p-3 bg-indigo-50/40 rounded-lg border border-indigo-100/60">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-indigo-950 text-sm">Vòng 2: Thi Trắc nghiệm</span>
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded-full text-xs">20 Điểm</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Trả lời nhanh <strong>5 câu hỏi trắc nghiệm</strong> trong thời gian <strong>3 phút</strong> (không sử dụng tài liệu). Trả lời đúng mỗi câu được 4 điểm. Sau câu thứ 5 nếu còn thời gian có thể quay lại câu đã bỏ qua.
              </p>
            </div>

            {/* Round 3 */}
            <div className="p-3 bg-indigo-50/40 rounded-lg border border-indigo-100/60">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-indigo-950 text-sm">Vòng 3: Thuyết trình & Tình huống</span>
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded-full text-xs">60 Điểm</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Bốc thăm chọn 01 tình huống, thuyết trình giải quyết tình huống đó trước hội trường. Thời gian tối đa <strong>05 phút</strong>.
              </p>
            </div>

          </div>

          {/* Time Limit Warnings */}
          <div className="bg-indigo-50/80 p-3.5 rounded-lg border border-indigo-100 flex items-start gap-2.5 text-xs text-indigo-900 leading-relaxed">
            <Clock className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-indigo-950 font-semibold mb-0.5">Quy định xử phạt vượt thời gian trình bày:</strong>
              • Vượt thời gian quy định đến 30 giây: <strong className="text-indigo-600">Trừ 1 điểm</strong> <br />
              • Vượt thời gian quá 30 giây đến 60 giây: <strong className="text-indigo-600">Trừ 3 điểm</strong> <br />
              • Vượt thời gian quá 60 giây trở lên: <strong className="text-indigo-600">Trừ 5 điểm</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Assembly decorative banner footer */}
      <div className="bg-indigo-950 text-white p-4 rounded-xl text-center font-serif flex items-center justify-center gap-3 shadow-inner border border-indigo-800">
        <ShieldCheck className="w-6 h-6 text-amber-400" />
        <span className="text-sm font-medium tracking-wide">
          BẢN QUYỀN BAN TỔ CHỨC HỘI THI ĐẢNG ỦY XÃ AN VINH • PHÁT TRIỂN NĂM 2026
        </span>
      </div>
    </div>
  );
}
