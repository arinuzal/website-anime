import prisma from "@/libs/prisma";

export async function POST(request) {
  const { username, comment, replyComment, anime_title, anime_mal_id, user_email, commentId } = await request.json();
  const data = { username, comment, replyComment, anime_title, anime_mal_id, user_email, commentId }

  const createReplyComment = await prisma.replyComment.create( { data } )

  if(!createReplyComment) return Response.json({status: 500, isCreated: false})
  else return Response.json({ status:200, isCreated: true});
}


// DELETE method in API (Next.js)
export async function DELETE(request) {
  const { anime_mal_id, user_email } = await request.json();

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