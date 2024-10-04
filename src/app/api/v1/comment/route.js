import prisma from "@/libs/prisma";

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


// DELETE method in API (Next.js)
export async function DELETE(request) {
  const { commentId } = await request.json();
  
  try {
    const deleteComment = await prisma.comment.deleteMany({
      where: { id: commentId },
    });

    if (deleteComment.count > 0) {
      return Response.json({ status: 200, isDeleted: true });
    } else {
      return Response.json({ status: 404, isDeleted: false });
    }
  } catch (error) {
    console.error("Error deleting comment:", error);
    return Response.json({ status: 500, isDeleted: false });
  }
}
