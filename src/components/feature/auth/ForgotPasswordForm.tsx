// "use client";

// import Link from "next/link";
// import React from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@radix-ui/react-label";
// import { MoveRight } from "lucide-react";
// import { cn } from "@/lib/utils/tailwind-merge";
// import { ForgotPasswordFormData, forgotPasswordSchema } from "@/lib/schemes/ForgotPassword.schema";



// export default function ForgotPasswordForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<ForgotPasswordFormData>({
//     resolver: zodResolver(forgotPasswordSchema),
//   });

//   const onSubmit = (data: ForgotPasswordFormData) => {
//     console.log("Form Data:", data);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="space-y-5 font-[family-name:var(--font-geist-mono)]"
//     >
//       {/* Email Field */}
//       <div>
//         <Label htmlFor="email" className="text-gray-800">
//           Email
//         </Label>

//         <Input
//           type="email"
//           id="email"
//           placeholder="user@example.com"
//           className={cn("w-full border-gray-200")}
//           {...register("email")}
//         />

//         {errors.email && (
//           <p className="text-sm text-red-500 mt-1">
//             {errors.email.message}
//           </p>
//         )}
//       </div>

//       {/* Submit */}
//       <div className="pt-6">
//         <Button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium flex items-center justify-center gap-2"
//         >
//           Continue
//           <MoveRight className="w-4 h-4" />
//         </Button>

//         <div className="text-center text-sm text-gray-500 mt-6">
//           Don&apos;t have an account?{" "}
//           <Link
//             href="/register"
//             className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
//           >
//             Create yours
//           </Link>
//         </div>
//       </div>
//     </form>
//   );
// }


"use client";

import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { MoveRight } from "lucide-react";
import { cn } from "@/lib/utils/tailwind-merge";
import { ForgotPasswordFormData, forgotPasswordSchema } from "@/lib/schemes/ForgotPassword.schema";
import { forgotPassword } from "@/lib/api/auth.api";
import { useRouter } from "next/navigation";


export default function ForgotPasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const { mutate, isLoading } = useMutation({
    mutationFn: (data: ForgotPasswordFormData) => forgotPassword(data),
    onSuccess: (res) => {
      alert(res.info);
    router.push("/verify-OPT"); // أو redirect حسب role

    },
    onError: (err: any) => {
      alert(err?.message || "Failed to send reset email");
    },
  });
  

  const onSubmit = (data: ForgotPasswordFormData) => {
    mutate(data);
    console.log("data.......", data )
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 font-[family-name:var(--font-geist-mono)]"
    >
      {/* Email Field */}
      <div>
        <Label htmlFor="email" className="text-gray-800">
          Email
        </Label>

        <Input
          type="email"
          id="email"
          placeholder="user@example.com"
          className={cn("w-full border-gray-200")}
          {...register("email")}
        />

        {errors.email && (
          <p className="text-sm text-red-500 mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-6">
        <Button
          type="submit"
          disabled={isSubmitting || isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium flex items-center justify-center gap-2"
        >
          {isLoading ? "Sending..." : "Continue"}
          <MoveRight className="w-4 h-4" />
        </Button>

        <div className="text-center text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
          >
            Create yours
          </Link>
        </div>
      </div>
    </form>
  );
}
