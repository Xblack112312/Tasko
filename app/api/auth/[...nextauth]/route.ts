import NextAuth from "next-auth";
import config from "@/lib/config";
import CredentialsProvider from "next-auth/providers/credentials";
import ConenctToDatabase from "@/lib/database";
import User from "@/models/User";
import bcrypt from "bcrypt";
import { JWT } from "next-auth/jwt";
import { AdapterUser } from "next-auth/adapters";

const handler = NextAuth({
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "email", type: "email" },
        password: { label: "password", type: "password" },
      },
      async authorize(credentials) {
        try {
          await ConenctToDatabase();

          const user = await User.findOne({ email: credentials?.email });

          if (!user) {
            return null;
          }

          const isValidPassword = await bcrypt.compare(
            credentials?.password as string,
            user?.password as string
          );

          if (!isValidPassword) {
            return null;
          }

          return user
        } catch (error) {
          console.log(error);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: AdapterUser | any }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: JWT }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/sign-in"
  },
  secret: config?.env.authsecret,
});

export { handler as GET, handler as POST };
