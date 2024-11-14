import prisma from "@/libs/prisma";
import Cors from "cors";

// Inisialisasi CORS
const cors = Cors({
  methods: ["GET", "POST", "OPTIONS", "DELETE"],
  origin: "https://ramanimelist.vercel.app", // Sesuaikan dengan domain frontend Anda
});

// Middleware untuk menjalankan CORS
const runCors = (req, res) =>
  new Promise((resolve, reject) => {
    cors(req, res, (result) =>
      result instanceof Error ? reject(result) : resolve(result)
    );
  });

// API Route
export async function POST(req) {
  // Menjalankan CORS middleware
  try {
    await runCors(req, req);  // Menjalankan middleware CORS sebelum memproses API
  } catch (error) {
    console.error("CORS Error:", error);
    return new Response(
      JSON.stringify({ status: 500, message: "CORS error" }),
      { status: 500 }
    );
  }

  try {
    // Mendapatkan data dari body request
    const { username, comment, anime_title, anime_mal_id, user_email } =
      await req.json();

    // Validasi data yang diperlukan
    if (!username || !comment || !anime_title || !anime_mal_id || !user_email) {
      return new Response(
        JSON.stringify({ status: 400, message: "Missing required fields" }),
        { status: 400 }
      );
    }

    // Membuat komentar baru
    const createComment = await prisma.comment.create({
      data: { username, comment, anime_title, anime_mal_id, user_email },
    });

    // Jika berhasil, kirimkan respons sukses
    return new Response(
      JSON.stringify({ status: 200, isCreated: true, data: createComment }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error creating comment:", error);
    return new Response(
      JSON.stringify({ status: 500, isCreated: false, message: error.message }),
      { status: 500 }
    );
  }
}