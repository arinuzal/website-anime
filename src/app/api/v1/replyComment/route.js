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

// POST method in API (Next.js)
export async function POST(request) {
  const {
    username,
    comment,
    replyComment,
    anime_title,
    anime_mal_id,
    user_email,
    commentId,
  } = await request.json();
  const data = {
    username,
    comment,
    replyComment,
    anime_title,
    anime_mal_id,
    user_email,
    commentId,
  };

  const createReplyComment = await prisma.replyComment.create({ data });

  if (!createReplyComment)
    return Response.json({ status: 500, isCreated: false });
  else return Response.json({ status: 200, isCreated: true });
}


// DELETE method in API (Next.js)
export async function DELETE(request) {
  const { commentId } = await request.json();
  
  try {
    const deleteComment = await prisma.replyComment.deleteMany({
      where: { id: commentId },
    });
    const deleteReplyComment = await prisma.comment.deleteMany({
      where: { id: commentId },
    });

    if (deleteComment.count || deleteReplyComment.count > 0) {
      return Response.json({ status: 200, isDeleted: true });
    } else {
      return Response.json({ status: 404, isDeleted: false });
    }
  } catch (error) {
    console.error("Error deleting comment/replyComment:", error);
    return Response.json({ status: 500, isDeleted: false });
  }
}
