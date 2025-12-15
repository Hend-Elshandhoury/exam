"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { getAllExams } from "@/app/api/dashboard/exam.api"; 
import { Clock } from 'lucide-react';


interface Exam {
  _id: string;
  name: string;
}

export default function ExamsPage() {
  const router = useRouter();

  const {
    data: exams,
    isPending,
    error,
  } = useQuery<Exam[], Error>({
    queryKey: ["exams"],
    queryFn: getAllExams,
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
      <p className="text-center text-gray-500 mt-6">No exams available.</p>
    );
  }

  return (
<div className=" grid grid-cols-1 gap-6">
  {exams?.exams?.map((exam) => (
    <div
      key={exam._id}
      className="bg-blue-50   border border-gray-200 overflow-hidden cursor-pointer px-6"
      onClick={() => router.push(`/diplomas/question?exam=${exam._id}`)}
    >
   
      <div className="flex items-center justify-between py-3">
        <div>
        <h2 className="text-blue-600 py-1  font-semibold text-[20px] align-middle font-mono">
  {exam.title}
</h2>        <p className="text-gray-500 font-normal text-[14px] align-middle font-mono">
  {exam.numberOfQuestions} Questions
</p>

        </div>

        <div className="flex items-center">
       

        <div className="flex items-center">
        <Clock className="h-4 w-4 text-gray-500 "/>
        <p className="text-gray-500 font-medium text-[14px]  align-middle font-mono px-1">

Duration :
</p>
          </div>
          <p className="text-gray-500 font-medium text-[14px] align-middle font-mono">{exam.duration} minutes</p>
        </div>
      </div>

  

     
    </div>
  ))}
</div>

  );
}
