"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/input-password";
import { Label } from "@radix-ui/react-label";
import { cn } from "@/lib/utils/tailwind-merge";
import { X, Loader2 } from "lucide-react";
import { ChangePasswordData, changePassword } from "@/lib/api/auth.api";
import { changePasswordSchema } from "@/lib/schemes/ChangePassword.schema";

export default function ChangePasswordForm() {


  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const newPassword = watch("password");

  const {isLoading ,mutate} = useMutation({
    mutationFn: (data: ChangePasswordData) => {

    },
    onSuccess: () => {
      alert("Password updated successfully!");
    },
    onError: (err: any) => {
      setPasswordError(err?.message || "Failed to update password");
    },
  });

  const onSubmit = (data: ChangePasswordData) => {
    setPasswordError(null);
    mutate(data);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      {/* Current Password */}
      <div className="space-y-2">
        <Label htmlFor="oldPassword">Current Password</Label>
        <PasswordInput
          id="oldPassword"
          placeholder="********"
          {...register("oldPassword")}
          className={cn("w-full border-gray-200", errors.oldPassword && "border-red-500")}
        />
        {errors.oldPassword && (
          <p className="text-sm text-red-500">{errors.oldPassword.message}</p>
        )}
      </div>

      {/* New Password */}
      <div className="space-y-2">
        <Label htmlFor="password">New Password</Label>
        <PasswordInput
          id="password"
          placeholder="********"
          {...register("password")}
          className={cn("w-full border-gray-200", errors.password && "border-red-500")}
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm New Password */}
      <div className="space-y-2">
        <Label htmlFor="rePassword">Confirm New Password</Label>
        <PasswordInput
          id="rePassword"
          placeholder="********"
          {...register("rePassword", {
            validate: (value) => value === newPassword || "Passwords do not match",
          })}
          className={cn("w-full border-gray-200", errors.rePassword && "border-red-500")}
        />
        {errors.rePassword && (
          <p className="text-sm text-red-500">{errors.rePassword.message}</p>
        )}
      </div>

      {/* Server Error */}
      {passwordError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
            <X className="h-3 w-3 text-white" />
          </div>
          <p className="text-sm text-red-700">{passwordError}</p>
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-6">
        <Button
          type="submit"
          disabled={isSubmitting || isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Updating...
            </>
          ) : (
            "Update Password"
          )}
        </Button>
      </div>
    </form>
  );
}
