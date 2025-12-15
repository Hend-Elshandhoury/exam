"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getExamsBySubject } from "@/app/api/dashboard/exam.api";
import { Loader2 } from "lucide-react";

interface Exam {
  _id: string;
  name: string;
}

export default function ExamsPage() {
  const { id: subjectId } = useParams(); // id من path
  const router = useRouter();

  const {
    data: exams,
    isPending,
    error,
  } = useQuery<Exam[], Error>({
    queryKey: ["exams", subjectId],
    queryFn: () => getExamsBySubject(subjectId!),
    enabled: !!subjectId,
  });

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 text-lg">{error.message}</p>
      </div>
    );
  }

  if (!exams || exams.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        No exams available for this subject.
      </p>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {exams && <h1> hendaaaaaaaaaaaaaa</h1>}
      {/* {exams.map((exam) => (
        <div
          key={exam._id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer"
          onClick={() => router.push(`/diplomas/question?exam=${exam._id}`)}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{exam.name}</h3>
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
            Start Exam
          </button>
        </div>
      ))} */}
    </div>
  );
}
