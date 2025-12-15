"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputPassword } from "@/components/ui/input-password";
import { PhoneInput } from "@/components/ui/phone-input";
import { cn } from "@/lib/utils/tailwind-merge";
import { Label } from "@radix-ui/react-label";
import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RegisterFormData,
  registerSchema,
} from "@/lib/schemes/register.schema";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signupData } from "@/app/api/auth.api";

export default function RegisterForm() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn:signupData ,
    onSuccess: (res) => {
      console.log("Signup Success:", res.message);
      router.push("/login"); 
    },
    onError: (err: any) => {
      console.log("Signup Error:", err.message);
    },
  });
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    mutate(data);
    console.log("data", data);
    // const payload =await signupService(data)
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 font-[family-name:var(--font-geist-mono)]"
      >
        <div className="flex gap-4">
          {/* First Name */}
          <div className="w-full">
            <Label htmlFor="firstName">First name</Label>
            <Input
              id="firstName"
              placeholder="Ahmed"
              {...register("firstName")}
              className={cn(
                "border-gray-200",
                errors.firstName && "border-red-500"
              )}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div className="w-full">
            <Label htmlFor="lastName">Last name</Label>
            <Input
              id="lastName"
              placeholder="Ali"
              {...register("lastName")}
              className={cn(
                "border-gray-200",
                errors.lastName && "border-red-500"
              )}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Username */}
        <div>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            placeholder="user123"
            {...register("username")}
            className={cn(
              "border-gray-200",
              errors.username && "border-red-500"
            )}
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="user@example.com"
            {...register("email")}
            className={cn("border-gray-200", errors.email && "border-red-500")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone">Phone</Label>
          <PhoneInput
            defaultCountry="EG"
            onChange={(value) => {
              if (!value) return setValue("phone", "");
              const localNumber = value.replace(/^\+20/, "0"); 
              setValue("phone", localNumber, { shouldValidate: true });
            }

}
          
            id="phone"
            placeholder="Enter your phone number"
            className={cn("w-full border-gray-200")}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="password">Password</Label>
          <InputPassword
            id="password"
            placeholder="Enter your password"
            {...register("password")}
            className={cn(
              "border-gray-200",
              errors.password && "border-red-500"
            )}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="rePassword">Confirm Password</Label>
          <InputPassword
            id="rePassword"
            placeholder="Confirm your password"
            {...register("rePassword")}
            className={cn(
              "border-gray-200",
              errors.rePassword && "border-red-500"
            )}
          />
          {errors.rePassword && (
            <p className="text-red-500 text-sm">{errors.rePassword.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="pt-6">
          <Button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium"
          >
            {isPending ? "Loading..." : " Create Account"}
          </Button>

          <div className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
            >
              Sign in
            </Link>
          </div>
        </div>
      </form>{" "}
    </>
  );
}
