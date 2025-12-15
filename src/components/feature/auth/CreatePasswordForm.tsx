// "use client";

// import React from "react";
// import Link from "next/link";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// import { Button } from "@/components/ui/button";
// import { InputPassword } from "@/components/ui/input-password";
// import { Label } from "@radix-ui/react-label";
// import { cn } from "@/lib/utils/tailwind-merge";
// import { CreatePasswordFormData, createPasswordSchema } from "@/lib/schemes/CreatePassword.schema";



// export default function CreatePasswordForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<CreatePasswordFormData>({
//     resolver: zodResolver(createPasswordSchema),
//   });

//   const onSubmit = (data: CreatePasswordFormData) => {
//     console.log("Password Data:", data);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="space-y-5 font-[family-name:var(--font-geist-mono)]"
//     >
//       {/* New Password */}
//       <div>
//         <Label htmlFor="newPassword" className="text-gray-800">
//           New password
//         </Label>
//         <InputPassword
//           id="newPassword"
//           placeholder="Enter new password"
//           className={cn("w-full border-gray-200")}
//           {...register("newPassword")}
//         />
//         {errors.newPassword && (
//           <p className="text-sm text-red-500 mt-1">
//             {errors.newPassword.message}
//           </p>
//         )}
//       </div>

//       {/* Confirm Password */}
//       <div>
//         <Label htmlFor="confirmNewPassword" className="text-gray-800">
//           Confirm new password
//         </Label>
//         <InputPassword
//           id="confirmNewPassword"
//           placeholder="Confirm new password"
//           className={cn("w-full border-gray-200")}
//           {...register("confirmNewPassword")}
//         />
//         {errors.confirmNewPassword && (
//           <p className="text-sm text-red-500 mt-1">
//             {errors.confirmNewPassword.message}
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
//           Reset Password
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

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { InputPassword } from "@/components/ui/input-password";
import { Label } from "@radix-ui/react-label";
import { cn } from "@/lib/utils/tailwind-merge";
import { CreatePasswordFormData, createPasswordSchema } from "@/lib/schemes/CreatePassword.schema";
import { resetPassword } from "@/lib/api/auth.api";

export default function CreatePasswordForm({ email }: { email: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreatePasswordFormData>({
    resolver: zodResolver(createPasswordSchema),
  });

  // mutation
  const mutation = useMutation({
    mutationFn: (data: CreatePasswordFormData) =>
      resetPassword({ email, newPassword: data.newPassword }),
    onSuccess: (res) => {
      alert("Password reset successfully! You can now login.");
    },
    onError: (err: any) => {
      alert(err?.message || "Failed to reset password");
    },
  });

  const onSubmit = (data: CreatePasswordFormData) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-[family-name:var(--font-geist-mono)]">
      {/* New Password */}
      <div>
        <Label htmlFor="newPassword" className="text-gray-800">
          New password
        </Label>
        <InputPassword
          id="newPassword"
          placeholder="Enter new password"
          className={cn("w-full border-gray-200", errors.newPassword && "border-red-500")}
          {...register("newPassword")}
        />
        {errors.newPassword && (
          <p className="text-sm text-red-500 mt-1">{errors.newPassword.message}</p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <Label htmlFor="confirmNewPassword" className="text-gray-800">
          Confirm new password
        </Label>
        <InputPassword
          id="confirmNewPassword"
          placeholder="Confirm new password"
          className={cn("w-full border-gray-200", errors.confirmNewPassword && "border-red-500")}
          {...register("confirmNewPassword")}
        />
        {errors.confirmNewPassword && (
          <p className="text-sm text-red-500 mt-1">{errors.confirmNewPassword.message}</p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-6">
        <Button
          type="submit"
          disabled={isSubmitting || mutation.isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium flex items-center justify-center gap-2"
        >
          {mutation.isLoading ? "Resetting..." : "Reset Password"}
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
