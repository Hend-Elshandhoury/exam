"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputPassword } from "@/components/ui/input-password";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/tailwind-merge";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, loginSchema } from "@/lib/schemes/login.schema";
import { CircleX } from "lucide-react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const response = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    console.log("response... signin", response);

    if (!response?.ok) {
      console.log(response?.error || "Invalid email or password");
    }
    console.log("Logged in successfully 🎉");

    router.push("/diplomas");
  };

  return (
    <>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 font-[family-name:var(--font-geist-mono)]"
      >
        {/* Email */}
        <div>
          <Label htmlFor="email" className="text-gray-700">
            Email
          </Label>
          <Input
            type="email"
            id="email"
            placeholder="user@example.com"
            className={cn("w-full border border-gray-200")}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="password" className="text-gray-700">
            Password
          </Label>
          <InputPassword
            id="password"
            placeholder="Enter your password"
            className={cn("w-full border border-gray-200")}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
          {/* Forgot Password */}
          <div className="flex justify-end mt-4 ">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              Forgot your password?
            </Link>
          </div>
        </div>

        <div>
          {errors.email && errors.password && (
            <div className="relative mt-3 ">
              <p className="text-sm w-full p-2 border border-red-600 bg-red-50 text-red-600 text-center">
                Something went wrong
              </p>

              <CircleX
                className="
      h-5 w-5 
      absolute 
      top-0 
      left-1/2 
      -translate-x-1/2 
      -translate-y-1/2 
      text-red-600 
      bg-white 
      rounded-full
    "
              />
            </div>
          )}
        </div>
        <div className="pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base font-medium"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>

          <div className="text-center text-sm text-gray-600 mt-6">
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
    </>
  );
}
