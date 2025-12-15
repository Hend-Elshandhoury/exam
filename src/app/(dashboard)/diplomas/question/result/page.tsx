"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Award,
  BarChart3,
} from "lucide-react"; // Assuming Lucide React for icons

interface WrongQuestion {
  QID: string;
  Question: string;
  inCorrectAnswer: string;
  correctAnswer: string;
  answers: Record<string, any>;
}

interface CorrectQuestion {
  QID: string;
  Question: string;
  correctAnswer: string;
  answers: Record<string, any>;
}

interface ExamResult {
  message: string;
  correct: number;
  wrong: number;
  total: string;
  WrongQuestions: WrongQuestion[];
  correctQuestions: CorrectQuestion[];
}

export default function Page() {
  const router = useRouter();
  const [results, setResults] = useState<ExamResult | null>(null);
  const [examId, setExamId] = useState<string>("");

  useEffect(() => {
    const storedResults = localStorage.getItem("examResults");
    const storedExamId = localStorage.getItem("examId");
    if (storedResults) {
      setResults(JSON.parse(storedResults));
      setExamId(storedExamId || "");
      // Clear after reading
      sessionStorage.removeItem("examResults");
      sessionStorage.removeItem("examId");
    } else {
      // If no results, redirect back
      router.push("/diplomas/exams");
    }
  }, [router]);

  if (!results) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading results...</div>
      </div>
    );
  }

  const { correct, wrong, total, WrongQuestions, correctQuestions } = results;
  const totalQuestions = correct + wrong;
  const scorePercentage = Math.round((correct / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.push(`/diplomas/questions?exam=${examId}`)}
          className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Exam
        </Button>

        {/* Header */}
        <div className="text-center space-y-6 mb-8">
          <div className="inline-flex items-center gap-2 bg-white rounded-full p-2 shadow-md">
            <Award className="h-6 w-6 text-yellow-500" />
            <h2 className="text-3xl font-bold text-gray-900">Exam Results</h2>
          </div>
          <p className="text-lg text-gray-600">
            Great job completing the exam!
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-green-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <p className="text-sm font-medium text-green-700">Correct</p>
            </div>
            <p className="text-3xl font-bold text-green-600 text-center">
              {correct}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border border-red-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-center gap-2 mb-2">
              <XCircle className="h-8 w-8 text-red-500" />
              <p className="text-sm font-medium text-red-700">Wrong</p>
            </div>
            <p className="text-3xl font-bold text-red-600 text-center">
              {wrong}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-center gap-2 mb-2">
              <BarChart3 className="h-8 w-8 text-blue-500" />
              <p className="text-sm font-medium text-blue-700">Score</p>
            </div>
            <p className="text-3xl font-bold text-blue-600 text-center">
              {total}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${scorePercentage}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-1">
              {scorePercentage}%
            </p>
          </div>
        </div>

        {/* Correct Questions */}
        {correctQuestions.length > 0 && (
          <div className="space-y-4 mb-8">
            <h3 className="text-xl font-semibold flex items-center gap-2 text-green-600">
              <CheckCircle className="h-5 w-5" />
              Correct Answers ({correct})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {correctQuestions.map((q) => (
                <div
                  key={q.QID}
                  className="bg-white border border-green-200 bg-green-50 p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <p className="font-medium text-gray-800 mb-3">{q.Question}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-700 font-semibold">
                      ✓ Correct!
                    </span>
                    <span className="text-gray-600">
                      Answer: {q.correctAnswer}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Wrong Questions */}
        {WrongQuestions.length > 0 && (
          <div className="space-y-4 mb-8">
            <h3 className="text-xl font-semibold flex items-center gap-2 text-red-600">
              <XCircle className="h-5 w-5" />
              Wrong Answers ({wrong})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {WrongQuestions.map((q) => (
                <div
                  key={q.QID}
                  className="bg-white border border-red-200 bg-red-50 p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <p className="font-medium text-gray-800 mb-3">{q.Question}</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-red-700">
                      Your Answer:{" "}
                      <span className="font-semibold">{q.inCorrectAnswer}</span>
                    </p>
                    <p className="text-green-700">
                      Correct Answer:{" "}
                      <span className="font-semibold">{q.correctAnswer}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Button */}
        <div className="text-center">
          <Button
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => router.push("/diplomas/subjects")}
          >
            Back to Subjects
          </Button>
        </div>
      </div>
    </div>
  );
}
