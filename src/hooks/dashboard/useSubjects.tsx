// src/hooks/useSubjects.ts
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getAllSubjects,
  getSingleSubject,
  addSubject,
  updateSubject,
  deleteSubject,
  SubjectData,
} from "@/lib/api/subjects.api";

export const useAllSubjects = (token: string) =>
  useQuery(["subjects"], () => getAllSubjects(token));

export const useSingleSubject = (id: string, token: string) =>
  useQuery(["subject", id], () => getSingleSubject(id, token));

export const useAddSubject = (token: string) =>
  useMutation((data: SubjectData) => addSubject(data, token));

export const useUpdateSubject = (token: string) =>
  useMutation(({ id, data }: { id: string; data: SubjectData }) =>
    updateSubject(id, data, token)
  );

export const useDeleteSubject = (token: string) =>
  useMutation((id: string) => deleteSubject(id, token));
