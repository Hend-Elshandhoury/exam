import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/tailwind-merge";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import ForgotPasswordForm from "@/components/feature/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="min-h-screen w-1/2">
        <div className="w-full h-full flex items-center justify-center p-8 lg:p-12 bg-white">
          <div className="w-2/3">
           <div className="pb-6">
           <h2 className="text-3xl font-bold  text-gray-900">
              Forgot Password
            </h2>
            <h3 className="text-gray-500 text-base font-[family-name:var(--font-geist-mono)] font-normal leading-none tracking-normal align-middle mt-2 ">
              Don&apos;t worry, we will help you recover your account.
            </h3>
            </div>

        <ForgotPasswordForm/>
          </div>
        </div>
      </div>
    </>
  );
}
