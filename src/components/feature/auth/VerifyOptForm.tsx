// "use client";

// import React from "react";
// import { useForm, Controller } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// import { Button } from "@/components/ui/button";
// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";
// import Link from "next/link";
// import { VerifyOtpFormData, VerifyOtpSchema } from "@/lib/schemes/VerifyOtp.schema";

// export default function VerifyOtpForm() {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<VerifyOtpFormData>({
//     resolver: zodResolver(VerifyOtpSchema),
//     defaultValues: {
//       otp: "",
//     },
//   });

//   const onSubmit = (data: VerifyOtpFormData) => {
//     console.log("OTP Code:", data.otp);
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//       {/* OTP Input Fields */}
//       <div className="space-y-2">
//         <div className="flex justify-center">
//           <Controller
//             name="otp"
//             control={control}
//             render={({ field }) => (
//               <InputOTP maxLength={6} value={field.value} onChange={field.onChange}>
//                       <InputOTPGroup>
//                         <InputOTPSlot index={0} />
//                       </InputOTPGroup>
//                       <InputOTPGroup>
//                         <InputOTPSlot index={1} />
//                       </InputOTPGroup>
//                       <InputOTPGroup>
//                         <InputOTPSlot index={2} />
//                       </InputOTPGroup>
//                       <InputOTPGroup>
//                         <InputOTPSlot index={3} />
//                       </InputOTPGroup>
//                       <InputOTPGroup>
//                         <InputOTPSlot index={4} />
//                       </InputOTPGroup>
//                       <InputOTPGroup>
//                         <InputOTPSlot index={5} />
//                       </InputOTPGroup>
//               </InputOTP>
//             )}
//           />
//         </div>

//         {errors.otp && (
//           <p className="text-sm text-red-500 text-center">{errors.otp.message}</p>
//         )}
//       </div>

//       {/* Resend */}
//       <div className="text-center text-sm text-gray-600 mt-6">
//         Didn&apos;t receive the code?{" "}
//         <Link
//           href="/register"
//           className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
//         >
//           Resend
//         </Link>
//       </div>

//       {/* Verify Button */}
//       <Button
//         type="submit"
//         disabled={isSubmitting}
//         className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Verify
//       </Button>

//       {/* Sign Up */}
//       <div className="text-center text-sm text-gray-600 mt-6 flex items-center justify-center gap-2">
//         Don&apos;t have an account?
//         <Link
//           href="/register"
//           className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
//         >
//           Create yours
//         </Link>
//       </div>
//     </form>
//   );
// }


"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Link from "next/link";
import { VerifyOtpFormData, VerifyOtpSchema } from "@/lib/schemes/VerifyOtp.schema";
import { verifyResetCode } from "@/lib/api/auth.api";

export default function VerifyOtpForm() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyOtpFormData>({
    resolver: zodResolver(VerifyOtpSchema),
    defaultValues: {
      otp: "",
    },
  });

  // mutation
  const mutation = useMutation({
    mutationFn: (data: VerifyOtpFormData) =>
      verifyResetCode({ resetCode: data.otp }),
    onSuccess: (res) => {
      alert("OTP verified successfully! You can now reset your password.");
    },
    onError: (err: any) => {
      alert(err?.message || "Invalid OTP code");
    },
  });

  const onSubmit = (data: VerifyOtpFormData) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* OTP Input Fields */}
      <div className="space-y-2">
        <div className="flex justify-center">
          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <InputOTP maxLength={6} value={field.value} onChange={field.onChange}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
              </InputOTPGroup>
              <InputOTPGroup>
                <InputOTPSlot index={1} />
              </InputOTPGroup>
              <InputOTPGroup>
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPGroup>
                <InputOTPSlot index={3} />
              </InputOTPGroup>
              <InputOTPGroup>
                <InputOTPSlot index={4} />
              </InputOTPGroup>
              <InputOTPGroup>
                <InputOTPSlot index={5} />
              </InputOTPGroup>
      </InputOTP>
            )}
          />
        </div>

        {errors.otp && (
          <p className="text-sm text-red-500 text-center">{errors.otp.message}</p>
        )}
      </div>

      {/* Resend */}
      <div className="text-center text-sm text-gray-600 mt-6">
        Didn&apos;t receive the code?{" "}
        <Link
          href="/register"
          className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
        >
          Resend
        </Link>
      </div>

      {/* Verify Button */}
      <Button
        type="submit"
        disabled={isSubmitting || mutation.isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {mutation.isLoading ? "Verifying..." : "Verify"}
      </Button>

      {/* Sign Up */}
      <div className="text-center text-sm text-gray-600 mt-6 flex items-center justify-center gap-2">
        Don&apos;t have an account?
        <Link
          href="/register"
          className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
        >
          Create yours
        </Link>
      </div>
    </form>
  );
}
