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
  await runCors(req, res); // Pastikan ini berjalan pertama kali

  // Logika API lainnya
  if (req.method === 'POST') {
    const { anime_image, anime_title, anime_mal_id, user_email } = await req.json();
    try {
      const createBookmark = await prisma.bookmark.create({
        data: { anime_image, anime_title, anime_mal_id, user_email },
      });

      if (createBookmark) {
        return res.json({ status: 200, isCreated: true });
      } else {
        return res.json({ status: 500, isCreated: false });
      }
    } catch (error) {
      console.error("Error creating bookmark:", error);
      return res.json({ status: 500, isCreated: false });
    }
  } else if (req.method === 'DELETE') {
    const { anime_image, anime_title, anime_mal_id, user_email } = await req.json();
    try {
      const deleteBookmark = await prisma.bookmark.deleteMany({
        where: { anime_mal_id, user_email },
      });

      if (deleteBookmark.count > 0) {
        return res.json({ status: 200, isDeleted: true });
      } else {
        return res.json({ status: 404, isDeleted: false });
      }
    } catch (error) {
      console.error("Error deleting bookmark:", error);
      return res.json({ status: 500, isDeleted: false });
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}