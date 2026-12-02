
import type { NextAuthOptions } from "next-auth";

import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

import bcrypt from "bcryptjs";

import User from "@/models/User";
import connectDb from "@/lib/db";
import { loginSchema } from "@/schemas/auth.schema";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  providers: [
    // EMAIL + PASSWORD AUTHENTICATION
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "you@example.com",
        },

        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },

      async authorize(credentials) {
        // 1. Validate login credentials
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;

        // 2. Connect to MongoDB
        await connectDb();

        // 3. Find user and include password
        const user = await User.findOne({
          email,
        }).select("+password");

        if (!user || !user.password) {
          return null;
        }

        // 4. Compare passwords
        const passwordMatches = await bcrypt.compare(
          password,
          user.password
        );

        if (!passwordMatches) {
          return null;
        }

        // 5. Return authenticated user
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.pic || null,
        };
      },
    }),

    // GOOGLE OAUTH AUTHENTICATION
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    // GOOGLE SIGN-IN
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        if (!user.email) {
          return false;
        }

        // Verify Google email
        const googleProfile = profile as
          | { email_verified?: boolean }
          | undefined;

        if (googleProfile?.email_verified !== true) {
          return false;
        }

        await connectDb();

        const email = user.email.toLowerCase();

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (!existingUser) {
          await User.create({
            name: user.name || "NeuroAgentFlow User",
            email,
            pic: user.image || null,
            provider: "google",
          });
        }
      }

      return true;
    },

    // JWT CALLBACK
    async jwt({ token, user }) {
      // Credentials login
      if (user?.id) {
        token.id = user.id;
      }

      // Resolve Google user's MongoDB ID
      if (token.email && !token.id) {
        await connectDb();

        const dbUser = await User.findOne({
          email: token.email.toLowerCase(),
        });

        if (dbUser) {
          token.id = dbUser._id.toString();
        }
      }

      return token;
    },

    // SESSION CALLBACK
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id;
      }

      return session;
    },
  },
};
