// src/hooks/useExams.ts
import { useQuery, useMutation } from "@tanstack/react-query";
import { getAllExams, getExamsBySubject, getExamById, addExam, Exam, AddExamData } from "@/lib/api/exams.api";

export const useAllExams = (token: string) =>
  useQuery<Exam[], Error>(["exams"], () => getAllExams(token));

export const useExamsBySubject = (token: string, subjectId: string) =>
  useQuery<Exam[], Error>(["exams", subjectId], () => getExamsBySubject(token, subjectId));

export const useExamById = (token: string, examId: string) =>
  useQuery<Exam, Error>(["exam", examId], () => getExamById(token, examId));

export const useAddExam = (token: string) =>
  useMutation((data: AddExamData) => addExam(token, data));


// const { data: exams, isLoading } = useAllExams(token);
// const addExamMutation = useAddExam(token);