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
  const { anime_image, anime_title, anime_mal_id, user_email } = await request.json();

  try {
    const createBookmark = await prisma.bookmark.create({
      data: { anime_image, anime_title, anime_mal_id, user_email },
    });

    if (createBookmark) {
      return Response.json({ status: 200, isCreated: true });
    } else {
      return Response.json({ status: 500, isCreated: false });
    }
  } catch (error) {
    console.error("Error creating bookmark:", error);
    return new Response(JSON.stringify({ status: 500, isCreated: false }), { status: 500 });
  }
}

// DELETE method in API (Next.js)
export async function DELETE(request) {
  const { anime_image, anime_title, anime_mal_id, user_email } = await request.json();

  try {
    const deleteBookmark = await prisma.bookmark.deleteMany({
      where: { anime_mal_id, user_email },
    });

    if (deleteBookmark.count > 0) {
      return Response.json({ status: 200, isDeleted: true });
    } else {
      return Response.json({ status: 404, isDeleted: false });
    }
  } catch (error) {
    console.error("Error deleting bookmark:", error);
    return Response.json({ status: 500, isDeleted: false });
  }
}
