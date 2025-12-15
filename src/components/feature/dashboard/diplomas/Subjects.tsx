// "use client";

// import { getSubjects } from "@/app/api/dashboard/subject.api";
// import { getExamsBySubject } from "@/app/api/dashboard/exam.api"; 
// import { useQuery } from "@tanstack/react-query";
// import { useState } from "react";
// import { Loader2 } from "lucide-react";
// import { DiplomasCard } from "./DiplomasCard";

// interface Subject {
//   _id: string;
//   name: string;
//   icon: string;
//   createdAt: string;
// }

// interface ApiResponse {
//   message: string;
//   metadata: {
//     currentPage: number;
//     numberOfPages: number;
//     limit: number;
//   };
//   subjects: Subject[];
// }

// interface Exam {
//   _id: string;
//   name: string;
// }

// export default function Subjects() {
//   const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
//   const token =
//     "YOUR_TOKEN_HERE";

//   const {
//     data: subjectsData,
//     isPending: subjectsPending,
//     error: subjectsError,
//   } = useQuery<ApiResponse, Error>({
//     queryKey: ["subjects"],
//     queryFn: getSubjects,
//   });

//   const {
//     data: examsData,
//     isPending: examsPending,
//     error: examsError,
//   } = useQuery<Exam[], Error>({
//     queryKey: ["exams", selectedSubject?._id],
//     queryFn: () => getExamsBySubject( selectedSubject!._id),
//     enabled: !!selectedSubject,
//     retry: 3,
//     staleTime: 5 * 60 * 1000,
//   });

//   const subjects = subjectsData?.subjects || [];

//   if (subjectsPending) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
//       </div>
//     );
//   }

//   if (subjectsError) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <p className="text-red-500 text-lg">
//           Error loading subjects: {subjectsError.message}
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="">

//       {!selectedSubject ? (
//         subjects.length === 0 ? (
//           <p className="text-gray-500 text-center">No subjects available.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mb-8 gap-y-4">
//           {subjects.map((subject) => (
//             <div
//               key={subject._id}
//               className="cursor-pointer"
//               onClick={() => setSelectedSubject(subject)}
//             >
//               <DiplomasCard
//                 title={subject.name}
//                 image={subject.icon || "/placeholder-icon.png"}
//               />
//             </div>
//           ))}
//         </div>
        
//         )
//       ) : (
//         <div>
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-xl font-semibold">
//               Exams for {selectedSubject.name}
//             </h2>
//             <button
//               onClick={() => setSelectedSubject(null)}
//               className="text-gray-500 hover:text-gray-700 text-sm"
//             >
//               Back to Subjects
//             </button>
//           </div>

//           {examsPending ? (
//             <div className="flex justify-center items-center h-64">
//               <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
//             </div>
//           ) : examsError ? (
//             <div className="flex justify-center items-center h-64">
//               <p className="text-red-500 text-lg">
//                 Error loading exams: {examsError.message}
//               </p>
//             </div>
//           ) : (
//             <h1>1 iiiiii</h1>
//             // <div>
//             //   {!examsData || examsData?.length === 0 ? (
//             //     <p className="text-gray-500 text-center">
//             //       No exams available for this subject.
//             //     </p>
//             //   ) : (
//             //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             //       {examsData?.map((exam) => (
//             //         <div
//             //           key={exam._id}
//             //           className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200"
//             //         >
//             //           <h3 className="text-lg font-semibold text-gray-900 mb-4">
//             //             {exam.name}
//             //           </h3>
//             //           <button className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors duration-200">
//             //             Start Exam
//             //           </button>
//             //         </div>
//             //       ))}
//             //     </div>
//             //   )}
//             // </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useQuery } from "@tanstack/react-query";
import { getSubjects } from "@/app/api/dashboard/subject.api";
import { Loader2 } from "lucide-react";
import { DiplomasCard } from "./DiplomasCard";
import { useRouter } from "next/navigation";

interface Subject {
  _id: string;
  name: string;
  icon: string;
  createdAt: string;
}

interface ApiResponse {
  message: string;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  subjects: Subject[];
}

export default function Subjects() {
  const router = useRouter();

  const { data: subjectsData, isPending: subjectsPending, error: subjectsError } =
    useQuery<ApiResponse, Error>({
      queryKey: ["subjects"],
      queryFn: getSubjects,
    });

  const subjects = subjectsData?.subjects || [];

  if (subjectsPending) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    );
  }

  if (subjectsError) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 text-lg">
          Error loading subjects: {subjectsError.message}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {subjects.map((subject) => (
        <div
          key={subject._id}
          className="cursor-pointer"
          onClick={() => router.push(`/diplomas/${subject._id}`)} // هنا نضيف id في path
        >
          <DiplomasCard
            title={subject.name}
            image={subject.icon || "/placeholder-icon.png"}
          />
        </div>
      ))}
    </div>
  );
}
