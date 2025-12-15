
"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckAnswer } from "@/app/api/dashboard/question.api";
import { useQuestionsByExam, useCheckQuestions } from "@/hooks/dashboard/useQuations";
import { Button } from "@/components/ui/button";

interface AnswerOption {
  answer: string;
  key: string;
}

interface Question {
  _id: string;
  question: string;
  answers: AnswerOption[];
  type: string;
  correct: string;
  exam?: {
    _id: string;
    title: string;
    duration: number; // المدة الكلية للامتحان
    subject: string;
    numberOfQuestions: number;
    active: boolean;
    createdAt: string;
  };
}

interface ExamResult {
  message: string;
  correct: number;
  wrong: number;
  total: string;
  WrongQuestions: Array<{
    QID: string;
    Question: string;
    inCorrectAnswer: string;
    correctAnswer: string;
    answers: Record<string, any>;
  }>;
  correctQuestions: Array<{
    QID: string;
    Question: string;
    correctAnswer: string;
    answers: Record<string, any>;
  }>;
}

export default function QuestionsPage() {
  const searchParams = useSearchParams();
  const examId = searchParams.get("exam");
  const router = useRouter();

  const { data: questions, isLoading, error } = useQuestionsByExam(examId || "");
  const checkMutation = useCheckQuestions();

  const questionList = questions?.questions || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0); // وقت كل سؤال بالثواني

  const currentQuestion = questionList[currentIndex];

  // تعيين الوقت لكل سؤال
  useEffect(() => {
    if (currentQuestion) {
      setTimeLeft(30); // مثال: كل سؤال 30 ثانية
    }
  }, [currentQuestion]);

  // مؤقت العد التنازلي
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const onAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const onNextQuestion = () => {
    if (currentIndex < questionList.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const onCheckAnswers = () => {
    const checkAnswers: CheckAnswer[] = Object.entries(answers).map(
      ([questionId, selected]) => ({
        questionId,
        correct: selected,
      })
    );
    checkMutation.mutate(
      { answers: checkAnswers, time: 10 },
      {
        onSuccess: (data: ExamResult) => {
          localStorage.setItem("examResults", JSON.stringify(data));
          localStorage.setItem("examId", examId || "");
          router.push("/diplomas/question/result");
        },
        onError: (err) => {
          console.error("Error checking answers:", err);
        },
      }
    );
  };

  if (!examId) {
    return <p className="text-red-500">No exam ID provided.</p>;
  }

  if (isLoading) return <p>Loading questions...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;
  if (questionList.length === 0) return <p>No questions available.</p>;

  return (
    <div className="p-6 bg-white space-y-6">
      <h2 className="text-2xl font-bold">{currentQuestion?.exam?.title}</h2>

      <div className="border p-6  space-y-4">
        <div className="flex justify-between items-center">
          <p className="font-semibold text-lg text-blue-600">{currentQuestion.question}</p>
          <p className="text-red-600 font-semibold">{timeLeft}s</p>
        </div>

        <div className=" p-4  space-y-4">
  {currentQuestion.answers.map((answerObj) => (
    <label
      key={answerObj.key}
      className="flex items-center gap-2 cursor-pointer  bg-gray-50 p-3 border border-gray-100"
    >
      <input
        type="radio"
        name={currentQuestion._id}
        value={answerObj.key}
        checked={answers[currentQuestion._id] === answerObj.key}
        onChange={(e) => onAnswerChange(currentQuestion._id, e.target.value)}
        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
      />
      <span className="text-sm">{answerObj.key}: {answerObj.answer}</span>
    </label>
  ))}
</div>

      </div>

      {currentIndex < questionList.length - 1 ? (
        <Button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          onClick={onNextQuestion}
          disabled={!answers[currentQuestion._id]}
        >
          Next Question
        </Button>
      ) : (
        <Button
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          onClick={onCheckAnswers}
          disabled={checkMutation.isLoading || Object.keys(answers).length === 0}
        >
          {checkMutation.isLoading ? "Checking..." : "Submit Answers"}
        </Button>
      )}
    </div>
  );
}
