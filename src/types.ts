export interface Question {
  id: number;
  questionText: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

export interface Situation {
  id: number;
  title: string;
  context: string;
  suggestedAnswer: string;
}

export interface TeamScore {
  round1: number; // Chào hỏi (max 20)
  round2: number; // Trắc nghiệm (max 20)
  round3: number; // Thuyết trình (max 60)
  overtimeMinutes: number; // Trình bày vượt thời gian (seconds)
  deduction: number; // Điểm bị trừ
}

export interface Team {
  id: string;
  name: string;
  representative: string;
  scores: TeamScore;
  currentSetId?: number; // Chosen 1-30 set for Round 2
  currentSituationId?: number; // Chosen 1-40 situation for Round 3
}

export enum ActiveRoundTab {
  INTRO = 'INTRO',
  ROUND1 = 'ROUND1',
  ROUND2 = 'ROUND2',
  ROUND3 = 'ROUND3',
  SCOREBOARD = 'SCOREBOARD'
}
