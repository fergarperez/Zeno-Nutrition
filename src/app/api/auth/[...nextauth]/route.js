import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google"
import GithubProvider from "next-auth/providers/github"
import { checkLogin } from "@/data/data";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
    // The name to display on the sign in form (e.g. "Sign in with...")
    credentials: {
      username: {},
      password: {}
    },
    async authorize(credentials) {
      // Add logic here to look up the user from the credentials supplied
      const admin = await checkLogin(credentials.name, credentials.password)

      if (admin) {
        // Any object returned will be saved in `user` property of the JWT
        return {
          name: admin.name,
        }
      } else {
        // If you return null then an error will be displayed advising the user to check their details.
        throw new Error("Usuario o contraseña incorrectos")

        // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
      }
    }
  }),
    GithubProvider({  
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
    // ...add more providers here
  ],
  secret: process.env.NEXTAUTH_SECRET
})



export {handler as GET, handler as POST}