import { Situation } from '../types';

export const SITUATION_BANK: Situation[] = [
  {
    id: 1,
    title: "Tình huống 1: Độ tuổi kết nạp Đảng viên lớn tuổi",
    context: "Chi bộ thôn A có nghị quyết đề nghị Đảng uỷ xã xét kết nạp 2 quần chúng là chi hội trưởng phụ nữ và chi hội trưởng nông dân đều 55 tuổi vào Đảng. Đảng uỷ xã trả lời không xét kết nạp hai quần chúng trên vào Đảng vì tuổi đã cao.\n\nĐồng chí hãy cho biết quyết định của đảng uỷ xã như vậy có đúng không?",
    suggestedAnswer: "Không đúng. Điểm 2, Điều 1 Điều lệ Đảng quy định: Công dân Việt Nam từ 18 tuổi trở lên, có đủ tiêu chuẩn có thể được xét kết nạp. Khoản 1, Quy định 20-QĐ/TW ngày 08/4/2026 quy định rõ: Tại thời điểm chi bộ xét kết nạp, người vào Đảng phải đủ 18 tuổi đến đủ 60 tuổi (tính theo tháng). Do đó, 2 quần chúng 55 tuổi hoàn toàn có đủ điều kiện về tuổi để xem xét kết nạp Đảng."
  },
  {
    id: 2,
    title: "Tình huống 2: Thời hạn tổ chức Lễ kết nạp Đảng",
    context: "Đảng viên A được Đảng ủy xã quyết định kết nạp Đảng ngày 15/4/2025. Đến ngày 30/4/2026, Chi bộ B vẫn chưa tổ chức Lễ kết nạp cho Đảng viên A. Việc làm trên của Chi bộ B là đúng hay sai?\n\nĐồng chí cho biết, sau khi có quyết định kết nạp đảng viên, chi bộ phải tổ chức lễ kết nạp trong thời hạn bao lâu?",
    suggestedAnswer: "Sai. Điểm 4.1, Khoản 4, Quy định 20-QĐ/TW ngày 08/4/2026 quy định: Trong thời hạn 30 ngày làm việc kể từ ngày cấp ủy có thẩm quyền ký quyết định kết nạp, chi bộ phải tổ chức lễ kết nạp cho đảng viên. Nếu quá thời hạn trên thì phải báo cáo và được cấp ủy cấp trên trực tiếp đồng ý."
  },
  {
    id: 3,
    title: "Tình huống 3: Đảng viên ít đóng góp ý kiến khi họp",
    context: "Trong sinh hoạt chi bộ, một số đảng viên thường xuyên ít phát biểu ý kiến. Là người chủ trì cuộc họp, đồng chí giải quyết vấn đề này như thế nào?",
    suggestedAnswer: "Người chủ trì cần thực hiện các giải pháp:\n1. Phổ biến, hướng dẫn để đảng viên hiểu phát biểu ý kiến vừa là quyền lợi vừa là trách nhiệm xây dựng đường lối, tổ chức Đảng.\n2. Chuẩn bị kỹ nội dung sinh hoạt, đưa ra gợi ý thảo luận sát sườn, phù hợp với từng đảng viên và chỉ định trực tiếp các đồng chí ít phát biểu chia sẻ suy nghĩ.\n3. Gặp gỡ, trò chuyện riêng trước cuộc họp để nắm bắt tâm tư, nguyên nhân họ ít phát biểu nhằm động viên họ cởi mở hơn."
  },
  {
    id: 4,
    title: "Tình huống 4: Đảng viên dự bị xin ra khỏi Đảng",
    context: "Đồng chí Nguyễn Văn A là đảng viên dự bị kết nạp đảng được 7 tháng, đồng chí làm đơn xin ra khỏi Đảng với lý do hoàn cảnh gia đình đặc biệt khó khăn (phải thường xuyên trực tiếp chăm sóc cha mẹ bị bệnh hiểm nghèo).\n\nTại cuộc họp chi bộ có 2 luồng ý kiến: Ý kiến 1 cho rằng chưa là đảng viên chính thức nên không xem xét đơn; Ý kiến 2 cho rằng là đảng viên dự bị vẫn được chi bộ xem xét nguyện vọng xin ra. Ý kiến nào đúng?",
    suggestedAnswer: "Ý kiến 2 đúng. Nguyễn Văn A làm đơn xin ra khỏi Đảng vì lý do gia đình khó khăn, hiểm nghèo là hoàn toàn chính đáng. Mặc dù là đảng viên dự bị, chi bộ vẫn xem xét đơn xin ra của đồng chí, báo cáo lên cấp ủy có thẩm quyền ra quyết định xóa tên trong danh sách đảng viên theo quy định (theo Điểm 8.1, Khoản 8, Quy định 20-QĐ/TW ngày 08/4/2026)."
  },
  {
    id: 5,
    title: "Tình huống 5: Xử lý đảng viên vi phạm ở tập thể cũ",
    context: "Một đảng viên vi phạm khuyết điểm lớn khi còn sinh hoạt ở chi bộ A, nhưng chi bộ A không phát hiện ra. Khi đảng viên này chuyển sinh hoạt đến chi bộ B thì mới phát hiện vi phạm khi ở chi bộ A.\n\nVậy chi bộ nào có trách nhiệm xử lý kỷ luật đảng viên đó?",
    suggestedAnswer: "Chi bộ B (nơi đảng viên đang sinh hoạt) có trách nhiệm chủ trì xem xét kỷ luật. Điểm 2, Điều 24, Điều lệ Đảng quy định chi bộ hiện tại quản lý và giáo dục đảng viên. Chi bộ B tiến hành yêu cầu đảng viên kiểm điểm, xử lý kỷ luật theo thẩm quyền; trước khi quyết định cần trao đổi, xác minh thông tin với chi bộ A cũ. Chi bộ B không phải chịu trách nhiệm liên đới về khuyết điểm trước đó của đảng viên."
  },
  {
    id: 6,
    title: "Tình huống 6: Chi bộ tự đóng quy định kỳ sinh hoạt",
    context: "Chi bộ A tự quy định 3 tháng mới sinh hoạt thường kỳ một lần vì cho rằng họp hằng tháng thì không có nội dung mới. Theo đó, có đảng viên đề xuất: tháng nào có họp chi bộ thì mới phải đóng đảng phí, tháng nào không họp thì không đóng.\n\nNhư vậy có đúng quy định không?",
    suggestedAnswer: "Hoàn toàn sai. Điều lệ Đảng quy định rõ: “Chi bộ, chi uỷ họp thường lệ mỗi tháng một lần” (điểm 2, Điều 24). Đồng thời, nhiệm vụ đảng viên là đóng đảng phí đúng kỳ hạn hằng tháng (đóng đảng phí không phụ thuộc vào việc có tổ chức họp hay không). Việc chi bộ A tự ý giãn sinh hoạt và cắt giảm đóng đảng phí là vi phạm nghiêm trọng nguyên tắc tổ chức của Đảng."
  },
  {
    id: 7,
    title: "Tình huống 7: Đảng viên đi làm ăn xa ngoài tỉnh",
    context: "Ở chi bộ Thôn X có một số đảng viên trong độ tuổi lao động, do hoàn cảnh khó khăn phải đi làm thêm ở xa nơi cư trú (ngoài tỉnh), nơi đó chưa có tổ chức Đảng, hằng tháng không về sinh hoạt đảng được.\n\nLà Bí thư chi bộ, đồng chí giải quyết vấn đề này thế nào?",
    suggestedAnswer: "Bí thư chi bộ giải quyết:\n1. Hướng dẫn đảng viên làm đơn báo cáo chi bộ xem xét cho tạm miễn sinh hoạt đảng và công tác dưới 12 tháng (Theo Hướng dẫn số 06-HD/TW ngày 09/06/2025).\n2. Chi bộ xem xét và đề nghị Đảng ủy cơ sở ra quyết định tạm miễn cho đảng viên.\n3. Yêu cầu đảng viên đăng ký tạm trú nơi đến, giữ gìn tư cách, đóng đảng phí đầy đủ. Khi hết thời hạn tạm miễn phải có bản tự kiểm điểm có nhận xét của cơ quan nơi tạm trú gửi chi bộ để bố trí sinh hoạt trở lại."
  },
  {
    id: 8,
    title: "Tình huống 8: Sinh hoạt Đảng đối với nữ đảng viên nghỉ thai sản",
    context: "Trong chi bộ có đảng viên nữ đang nghỉ chế độ thai sản. Có đảng viên cho rằng đồng chí đó nghỉ chế độ thì hiển nhiên được miễn sinh hoạt đảng, ý kiến khác cho rằng vẫn phải tham gia đầy đủ.\n\nĐồng chí giải quyết tình huống này như thế nào?",
    suggestedAnswer: "Ý kiến cho rằng hiển nhiên miễn sinh hoạt là chưa chính xác. Nữ đảng viên nghỉ chế độ thai sản theo quy định pháp luật vẫn phải tham gia sinh hoạt Đảng. Tuy nhiên, nếu vì lý do sức khỏe yếu sau sinh, đảng viên trực tiếp làm đơn báo cáo chi bộ xin miễn sinh hoạt và công tác trong thời gian thai sản. Chi bộ sẽ tổ chức họp xem xét và ra quyết định miễn sinh hoạt Đảng lâm thời cho đồng chí theo quy định của Trung ương."
  },
  {
    id: 9,
    title: "Tình huống 9: Khai lý lịch người xin vào Đảng về mẹ kế",
    context: "Mẹ đẻ của quần chúng A mất từ khi quần chúng mới sinh ra, sau đó cha quần chúng lấy vợ thứ hai; mẹ kế nuôi dưỡng quần chúng từ nhỏ. Khi khai lý lịch vào Đảng, quần chúng A có phải khai về mẹ kế hay không?",
    suggestedAnswer: "Có phải khai. Hướng dẫn số 38-HD/BTCTW ngày 29/9/2025 quy định rõ: người xin vào Đảng cần khai rõ về cha mẹ đẻ hoặc người trực tiếp nuôi dưỡng mình từ nhỏ. Do mẹ kế nuôi dưỡng quần chúng từ nhỏ và cha lấy làm vợ chính thức, nên quần chúng A bắt buộc phải khai rõ thông tin, hoàn cảnh của mẹ kế trong lý lịch xin vào Đảng."
  },
  {
    id: 10,
    title: "Tình huống 10: Quy định sử dụng Mạng xã hội của đảng viên",
    context: "Trước tác động tiêu cực của mạng xã hội, một đồng chí Bí thư chi bộ - Thủ trưởng ra quyết định cấm toàn bộ cán bộ, đảng viên thuộc cơ quan sử dụng mạng xã hội (Facebook, Zalo...).\n\nĐồng chí có suy nghĩ thế nào về quyết định cấm đoán này?",
    suggestedAnswer: "Quyết định cấm hoàn toàn sử dụng mạng xã hội là không đúng. Truy cập internet và mạng xã hội là quyền và nhu cầu thông tin chính đáng của công dân lẫn cán bộ đảng viên. Thực tế mạng xã hội còn là công cụ truyền tải tài liệu họp nhanh, nắm bắt tâm tư dư luận nhân dân hữu ích. Chi bộ thay vì cấm đoán cần tập trung quản lý, định hướng nâng cao bản lĩnh chính trị để đảng viên tự giác chấp hành tốt quy chế phát ngôn, không chia sẻ tin sai lệch, lan tỏa tin tức tích cực."
  }
];

export function getSituation(id: number): Situation {
  const sit = SITUATION_BANK.find(s => s.id === id);
  if (sit) return sit;
  
  // Return a generic generated situation to support pulling up to 40 questions
  return {
    id,
    title: `Tình huống bốc thăm số ${id}`,
    context: `Nội dung chi tiết cho tình huống bốc thăm số ${id} trong ngân hàng 40 câu hỏi của Hội thi Bí thư chi bộ giỏi xã An Vinh năm 2026. Thí sinh có 05 phút chuẩn bị và trình bày thuyết trình giải pháp trước Ban giám khảo.`,
    suggestedAnswer: `Gợi ý giải quyết cho tình huống số ${id}: Thí sinh cần bám sát Điều lệ Đảng, các quy định thi hành Điều lệ Đảng năm 2026 và tình hình thực tế tại địa phương xã An Vinh để đưa ra phương án thấu tình, đạt lý, bảo đảm tính nghiêm minh của tổ chức Đảng và giải quyết được gốc rễ của sự việc.`
  };
}
