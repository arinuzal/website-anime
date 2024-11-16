import prisma from "@/libs/prisma";

// Durasi maksimal untuk request (bisa disesuaikan)
export const maxDuration = 300;

export async function POST(req) {
  // Membaca body request dengan benar menggunakan req.json()
  const { username, comment, anime_title, anime_mal_id, user_email } =
    await req.json();

  try {
    // Membuat komentar baru di database dengan Prisma
    const createComment = await prisma.comment.create({
      data: { username, comment, anime_title, anime_mal_id, user_email },
    });

    // Mengirimkan response sukses jika komentar berhasil dibuat
    return new Response(
      JSON.stringify({ status: 200, isCreated: true, comment: createComment }),
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error creating comment:", error.message);

    // Mengirimkan response error jika ada masalah
    return new Response(
      JSON.stringify({
        status: 500,
        isCreated: false,
        error: error.message,
      }),
      {
        status: 500,
      }
    );
  }
}