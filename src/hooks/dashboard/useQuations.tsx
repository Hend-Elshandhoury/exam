// src/hooks/useQuestions.ts
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  Question,
  AddQuestionData,
  addQuestion,
  getAllQuestions,
  getQuestionsByExam,
  getQuestionById,
  getUserHistory,
  checkQuestions,
  CheckAnswer,
} from "@/app/api/dashboard/question.api";

export const useAllQuestions = (token: string) =>
  useQuery<Question[], Error>({
    queryKey: ["questions"],
    queryFn: () => getAllQuestions(token),
  });

export const useQuestionsByExam = (token: string, examId: string) =>
  useQuery<Question[], Error>({
    queryKey: ["questions", examId],
    queryFn: () => getQuestionsByExam(token, examId),
  });

export const useQuestionById = (token: string, questionId: string) =>
  useQuery<Question, Error>({
    queryKey: ["question", questionId],
    queryFn: () => getQuestionById(token, questionId),
  });

export const useUserHistory = (token: string) =>
  useQuery<any, Error>({
    queryKey: ["history"],
    queryFn: () => getUserHistory(token),
  });

export const useAddQuestion = (token: string) =>
  useMutation({
    mutationFn: (data: AddQuestionData) => addQuestion(token, data),
  });

export const useCheckQuestions = (token: string) =>
  useMutation({
    mutationFn: ({ answers, time }: { answers: CheckAnswer[]; time: number }) =>
      checkQuestions(token, answers, time),
  });
