import NextAuth from "next-auth";
import githubAuth from "next-auth/providers/github";
import Cors from 'cors'

// Inisialisasi CORS
const cors = Cors({
  methods: ['GET', 'POST', 'OPTIONS'],
  origin: 'https://ramanimelist.vercel.app', // Tentukan domain front-end Anda
})

// Middleware untuk menjalankan CORS
const runCors = (req, res) => new Promise((resolve, reject) => {
  cors(req, res, (result) => result instanceof Error ? reject(result) : resolve(result))
})

export default async function handler(req, res) {
  await runCors(req, res)

  // Logika API lainnya
  res.status(200).json({ message: 'API works!' })
}

export const authOption = {
  providers: [
    githubAuth({
      clientId: process.env.GITHUB_CLIENT,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOption);

export { handler as GET, handler as POST };
