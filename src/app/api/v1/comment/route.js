import prisma from "@/libs/prisma";

export const maxDuration = 300

export async function POST(req) {
  const { username, comment, anime_title, anime_mal_id, user_email } =
    await req.json();

  try {
    const createComment = await prisma.comment.create({
      data: { username, comment, anime_title, anime_mal_id, user_email },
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

