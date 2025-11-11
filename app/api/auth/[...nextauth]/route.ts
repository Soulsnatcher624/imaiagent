import NextAuth, { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
// import { PrismaAdapter } from "@auth/prisma-adapter"; // ❌ disable for now
// import { prisma } from "@/lib/db";

export const authOptions: AuthOptions = {
  // adapter: PrismaAdapter(prisma), // ❌ temporarily disable adapter

  session: {
    strategy: "jwt", // ✅ use stateless sessions until DB is stable
  },

  providers: [
    // ✅ Manual admin login
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // ✅ Allow admin to log in
        if (
          credentials?.email?.toLowerCase() === "admin" &&
          credentials?.password === "admin123"
        ) {
          return {
            id: "1",
            name: "Admin",
            email: "admin@iamagent.com",
            role: "ADMIN",
          };
        }

        // ❌ Reject others for now
        return null;
      },
    }),

    // ✅ Google login (works once credentials are added in .env)
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],

  pages: {
    signIn: "/signin", // your custom login page
  },

  callbacks: {
    async session({ session, token }) {
      if (token) {
        (session.user as any).id = token.sub;
        (session.user as any).role = (token as any).role ?? "USER";
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        (token as any).role = (user as any).role ?? "USER";
      }
      return token;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
