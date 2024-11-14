import prisma from "@/libs/prisma";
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


export async function POST(request) {
  const {
    username,
    comment,
    anime_title,
    anime_mal_id,
    user_email,
  } = await request.json();

  const data = { username, comment, anime_title, anime_mal_id, user_email };

  const createComment = await prisma.comment.create({ data });

  if (!createComment) return Response.json({ status: 500, isCreated: false });
  else return Response.json({ status: 200, isCreated: true });
}

