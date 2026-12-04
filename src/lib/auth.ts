// src/lib/auth.ts
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode, JwtPayload } from "jwt-decode";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const res = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
            },
          );

          const json = await res.json();

          if (!res.ok) throw new Error(json.message ?? "Login failed");

          const jwt: { id: string } = jwtDecode(json.token);

          return {
            id: jwt.id,
            name: json.user.name,
            email: json.user.email,
            accesstoken: json.token,
          };
        } catch (error) {
          throw new Error(
            error instanceof Error ? error.message : "Something went wrong",
          );
        }
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  // executes after successfull login or user refresh

  callbacks: {
    jwt({ token, user }) {
      if (user) token.routeToken = user.accesstoken;
      return token;
    },

    session({ session, token }) {
      session.id = token.sub as string;
      return session;
    },
  },

  session: {
    strategy: "jwt",
  },
};
