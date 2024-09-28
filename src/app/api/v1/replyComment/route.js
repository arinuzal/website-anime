import prisma from "@/libs/prisma";

export async function POST(request) {
  const { username, comment, replyComment, anime_title, anime_mal_id, user_email, commentId } = await request.json();
  const data = { username, comment, replyComment, anime_title, anime_mal_id, user_email, commentId }

  const createReplyComment = await prisma.replyComment.create( { data } )

  if(!createReplyComment) return Response.json({status: 500, isCreated: false})
  else return Response.json({ status:200, isCreated: true});
}