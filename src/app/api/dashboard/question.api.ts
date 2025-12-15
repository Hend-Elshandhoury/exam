// src/lib/api/questions.api.ts
import { API } from "@/lib/constants/api";

export interface Question {
  _id: string;
  question: string;
  A1: string;
  A2: string;
  A3: string;
  A4: string;
  correct: string;
  subject: string;
  exam: string;
}

// POST add question
export interface AddQuestionData {
  question: string;
  A1: string;
  A2: string;
  A3: string;
  A4: string;
  correct: string;
  subject: string;
  exam: string;
}

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";

export const addQuestion = async (
  token: string,
  data: AddQuestionData
): Promise<Question> => {
  const res = await fetch(`${API}/questions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      token,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add question");
  return res.json();
};

// GET all questions
export const getAllQuestions = async (token: string): Promise<Question[]> => {
  const res = await fetch(`${API}/questions`, {
    headers: { Authorization: `Bearer ${token}`, token },
  });
  if (!res.ok) throw new Error("Failed to fetch questions");
  return res.json();
};

// GET questions by exam
export const getQuestionsByExam = async (
  examId: string
): Promise<Question[]> => {
  const res = await fetch(`${API}/questions?exam=${examId}`, {
    headers: { token :token },
  });
  if (!res.ok) throw new Error("Failed to fetch questions by exam");
  return res.json();
};

// GET single question
export const getQuestionById = async (
  token: string,
  questionId: string
): Promise<Question> => {
  const res = await fetch(`${API}/questions/${questionId}`, {
    headers: { Authorization: `Bearer ${token}`, token },
  });
  if (!res.ok) throw new Error("Failed to fetch question");
  return res.json();
};

// GET user history
export const getUserHistory = async (token: string): Promise<any> => {
  const res = await fetch(`${API}/questions/history`, {
    headers: { Authorization: `Bearer ${token}`, token },
  });
  if (!res.ok) throw new Error("Failed to fetch user history");
  return res.json();
};

// POST check answers
export interface CheckAnswer {
  questionId: string;
  correct: string;
}
export const checkQuestions = async (
  token: string,
  answers: CheckAnswer[],
  time: number
): Promise<any> => {
  const res = await fetch(`${API}/questions/check`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      token,
    },
    body: JSON.stringify({ answers, time }),
  });
  if (!res.ok) throw new Error("Failed to check answers");
  return res.json();
};
