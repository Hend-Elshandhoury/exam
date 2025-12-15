import { API } from "@/lib/constants/api";

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";

// export const getExams = async ({ pageParam }: { pageParam: number }) => {
//   const token =
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";

//   const response = await fetch(`${BASE_URL}?limit=${5}&page=${pageParam}`, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       token: token,
//     },
//   });

//   const payload = await response.json();
//   console.log("payload", payload);

//   // if (payload.status !== "success") {
//   //   throw new Error(payload.message);
//   // }
//   console.log("data sond payload", payload);

//   return payload;
// };

// export const getExamById = async (examId: string) => {
//   const token =
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";

//   const response = await fetch(
//     `${BASE_URL}/${examId}`,
//     {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         token: token,
//       },
//     }
//   );

//   if (!response.ok) {
//     throw new Error("Failed to fetch exam");
//   }

//   const payload = await response.json();
//   console.log("payload......................@",payload);

//   return payload;
// };

// export const getExamsBySubject = async (subjectId: string) => {
//   const token =
//     "eyJhbGciOiJIUzI1NiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTcyODA4Mjc5MX0.s7uFfpSqEfrTz9un6WL_YUM6_-3-_-KwHloU4VtDBeE";

//   const response = await fetch(
//     `https://exam.elevateegy.com/api/v1/exams?subject=${subjectId}`,
//     {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         token: token,
//       },
//     }
//   );

//   if (!response.ok) {
//     throw new Error("Failed to fetch exams");
//   }
//   const payload = await response.json();
//   console.log("payload......................@",payload);
//   return payload;
// };

// src/lib/api/exams.api.ts

export interface Exam {
  _id: string;
  title: string;
  duration: number;
  subject: string;
  numberOfQuestions: number;
  icon?: string;
}

export const getAllExams = async (): Promise<Exam[]> => {
  const res = await fetch(`${API}/exams`, {
    headers: { token: token },
  });
  if (!res.ok) throw new Error("Failed to fetch exams");
  return res.json();
};

// GET exams by subject

// export const getExamsBySubject = async (

//   token: string,
//   subjectId: string
// ): Promise<Exam[]> => {
//   const token =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";
//   const res = await fetch(`${API}/exams?subject=${subjectId}`, {
//     headers: { Authorization: `Bearer ${token}`, token: token },
//   });
//   if (!res.ok) throw new Error("Failed to fetch exams by subject");
//   return res.json();
// };

// const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";

export const getExamsBySubject = async (subjectId: string): Promise<Exam[]> => {
  const res = await fetch(`${API}/exams?subject=${subjectId}`, {
    headers: {
token:token    },
  });

  if (!res.ok) throw new Error("Failed to fetch exams by subject");

  return res.json() as Promise<Exam[]>;
};
// GET exam by ID
export const getExamById = async (examId: string): Promise<Exam> => {
  const res = await fetch(`${API}/exams/${examId}`, {
    headers: {
      token:token    },  });
  if (!res.ok) throw new Error("Failed to fetch exam");
  return res.json();
};

// POST add exam
export interface AddExamData {
  title: string;
  duration: number;
  subject: string;
  numberOfQuestions: number;
  icon?: string;
}

export const addExam = async (
  token: string,
  data: AddExamData
): Promise<Exam> => {
  const res = await fetch(`${API}/exams`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add exam");
  return res.json();
};
