import { NextAuthOptions } from "next-auth";
import { LoginResponse } from "./lib/types/auth";
import Credentials from "next-auth/providers/credentials";
import { API } from "./lib/constants/api";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
    error: "/login",
    signOut: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const response = await fetch(`${API}/auth/signin`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
        });

        const payload: ApiResponse<LoginResponse> = await response.json();

        if ("code" in payload) {
          throw new Error(payload.message);
        }
        return {
          id: payload.user._id,
          accessToken: payload.token,
          user: payload.user,
          name: payload.user.name,
          email: payload.user.email,
        };
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user, account, profile }) => {
      if (user && !account) {
        token.accessToken = user.accessToken;
        token.user = user.user;
      }

      if (profile) {
        token.accessToken = account?.access_token || "";
        token.user = {
          _id: profile.sub!,
          username: profile.given_name,
          firstName: profile.given_name,
          lastName: profile.family_name,
          email: profile.email!,
          phone: "",
          role: "user",
          isVerified: profile.email_verified,
          createdAt: profile.iss,
        };
      }

      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user = token.user;
      return session;
    },
  },
};
