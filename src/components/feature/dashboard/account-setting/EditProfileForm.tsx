"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { signOut } from "next-auth/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { cn } from "@/lib/utils/tailwind-merge";
import {
  deleteMyAccount,
  editProfile,
  EditProfileData,
  getMyAccount,
} from "@/lib/api/setting.api";
import { editProfileSchema } from "@/lib/schemes/editProfile.schema";

interface ApiResponse {
  user: {
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    phone: string;
  };
}

export default function EditProfileForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const { data: user, isLoading: userLoading } = useQuery<ApiResponse, Error>({
    queryKey: ["profile"], 
    queryFn: () => getMyAccount(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EditProfileData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      phone: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        firstName: user.user.firstName || "",
        lastName: user.user.lastName || "",
        username: user.user.username || "",
        email: user.user.email || "",
        phone: user.user.phone || "",
      });
    }
  }, [user, reset]);

  const updateMutation = useMutation({
    mutationFn: (data: EditProfileData) => {
      return editProfile(data);
    },
    onSuccess: () => {
      setServerError(null);
      alert("Profile updated successfully!");
    },
    onError: (err: any) => {
      setServerError(err?.message || "Failed to update profile");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => {
      return deleteMyAccount();
    },
    onSuccess: () => {
      alert("Account deleted successfully!");
      signOut({ callbackUrl: "/login" });
    },
    onError: (err: any) => {
      setServerError(err?.message || "Failed to delete account");
    },
  });

  const onSubmit = (data: EditProfileData) => {
    setServerError(null);
    updateMutation.mutate(data);
  };

  if (userLoading) return <p>Loading...</p>; 

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 font-[family-name:var(--font-geist-mono)] bg-white w-full px-3 py-4">
      <div className="flex gap-2">
        {/* First Name */}
        <div className=" w-full">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            {...register("firstName")}
            className={cn(
              "w-full border-gray-200",
              errors.firstName && "border-red-500"
            )}
          />
          {errors.firstName && (
            <p className="text-sm text-red-500">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div className=" w-full">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            {...register("lastName")}
            className={cn(
              "w-full border-gray-200",
              errors.lastName && "border-red-500"
            )}
          />
          {errors.lastName && (
            <p className="text-sm text-red-500">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Username */}
      <div className="">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          {...register("username")}
          className={cn(
            "w-full border-gray-200",
            errors.username && "border-red-500"
          )}
        />
        {errors.username && (
          <p className="text-sm text-red-500">{errors.username.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          {...register("email")}
          className={cn(
            "w-full border-gray-200",
            errors.email && "border-red-500"
          )}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          {...register("phone")}
          className={cn(
            "w-full border-gray-200",
            errors.phone && "border-red-500"
          )}
        />
        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>

      {serverError && (
        <p className="text-sm text-red-500 text-center">{serverError}</p>
      )}

      <div className="flex gap-4">
        <Button
          type="submit"
          disabled={updateMutation.isLoading }
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3"
        >
          {updateMutation.isLoading ? "Updating..." : "Update Profile"}
        </Button>

        <Button
          type="button"
          disabled={deleteMutation.isLoading }
          onClick={() => {
            if (
              confirm(
                "Are you sure you want to delete your account? This action cannot be undone."
              )
            ) {
              deleteMutation.mutate();
            }
          }}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3"
        >
          {deleteMutation.isLoading ? "Deleting..." : "Delete Account"}
        </Button>
      </div>
    </form>
  );
}
