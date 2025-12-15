export type LoginResponse = {
  token: string;
  user: User["user"];
};
import NextAuth from "next-auth";

import NextAuth from "next-auth";
import { User } from "@/domains/auth/entities/User";

declare module "next-auth" {
  interface Session {
    accessToken: string;
    user: User;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken: string;
    user: User;
  }
}

// src/domains/auth/entities/User.ts
export interface User {
  _id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: "user" | "admin" | "instructor";
  isVerified: boolean;
  createdAt: string;
}

