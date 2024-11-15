import prisma from "@/libs/prisma";
import Cors from "cors";

// Inisialisasi CORS
const cors = Cors({
  methods: ["GET", "POST", "OPTIONS", "DELETE"],
  origin: "http://ramanimelist.vercel.app", // Sesuaikan dengan domain frontend Anda
});

// Middleware untuk menjalankan CORS
const runCors = (req, res) =>
  new Promise((resolve, reject) => {
    cors(req, res, (result) =>
      result instanceof Error ? reject(result) : resolve(result)
    );
  });

export const maxDuration = 300

export async function POST(req) {
  const { anime_image, anime_title, anime_mal_id, user_email } =
    await req.json();

  try {
    const createBookmark = await prisma.bookmark.create({
      data: { anime_image, anime_title, anime_mal_id, user_email },
    });

    return new Response(JSON.stringify({ status: 200, isCreated: true }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error creating bookmark:", error);
    return new Response(JSON.stringify({ status: 500, isCreated: false }), {
      status: 500,
    });
  }
}

export async function DELETE(req) {
  const { anime_image, anime_title, anime_mal_id, user_email } =
    await req.json();

  try {
    const deleteBookmark = await prisma.bookmark.deleteMany({
      where: { anime_mal_id, user_email },
    });

    if (deleteBookmark.count > 0) {
      return new Response(JSON.stringify({ status: 200, isDeleted: true }), {
        status: 200,
      });
    } else {
      return new Response(JSON.stringify({ status: 404, isDeleted: false }), {
        status: 404,
      });
    }
  } catch (error) {
    console.error("Error deleting bookmark:", error);
    return new Response(JSON.stringify({ status: 500, isDeleted: false }), {
      status: 500,
    });
  }
}
