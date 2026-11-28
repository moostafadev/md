export type AdminFaq = {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  categoryAr: string | null;
  categoryEn: string | null;
  clicks: number;
  order: number;
  active: boolean;
};

export type PublicFaq = {
  id: string;
  question: string;
  answer: string;
  category: string | null;
};
