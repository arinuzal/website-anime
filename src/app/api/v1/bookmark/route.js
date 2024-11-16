import prisma from "@/libs/prisma";

export const maxDuration = 300;

export async function POST(req) {
  try {
    const { anime_image, anime_title, anime_mal_id, user_email } = await req.json();

    // Pastikan data yang diterima ada
    if (!anime_image || !anime_title || !anime_mal_id || !user_email) {
      return new Response(
        JSON.stringify({ status: 400, isCreated: false, message: "Missing required fields" }),
        { status: 400 }
      );
    }

    // Membuat bookmark baru menggunakan Prisma
    const createBookmark = await prisma.bookmark.create({
      data: { anime_image, anime_title, anime_mal_id, user_email },
    });

    return new Response(
      JSON.stringify({ status: 200, isCreated: true }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error creating bookmark:", error);
    return new Response(
      JSON.stringify({ status: 500, isCreated: false, message: "Server error" }),
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const { anime_image, anime_title, anime_mal_id, user_email } = await req.json();

    // Pastikan data yang diterima ada
    if (!anime_mal_id || !user_email) {
      return new Response(
        JSON.stringify({ status: 400, isDeleted: false, message: "Missing required fields" }),
        { status: 400 }
      );
    }

    // Menghapus bookmark menggunakan Prisma
    const deleteBookmark = await prisma.bookmark.deleteMany({
      where: { anime_mal_id, user_email },
    });

    if (deleteBookmark.count > 0) {
      return new Response(
        JSON.stringify({ status: 200, isDeleted: true }),
        { status: 200 }
      );
    } else {
      return new Response(
        JSON.stringify({ status: 404, isDeleted: false, message: "Bookmark not found" }),
        { status: 404 }
      );
    }
  } catch (error) {
    console.error("Error deleting bookmark:", error);
    return new Response(
      JSON.stringify({ status: 500, isDeleted: false, message: "Server error" }),
      { status: 500 }
    );
  }
}