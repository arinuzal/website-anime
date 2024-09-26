// import prisma from "@/libs/prisma";

// export async function POST(request) {
//   const { username, commentId, comment, replyComment, anime_title, anime_mal_id, user_email } = await request.json();
//   const data = { username, commentId, comment, replyComment, anime_title, anime_mal_id, user_email }

//   const createReplyComment = await prisma.replyComment.create( { data } )

//   if(!createReplyComment) return Response.json({status: 500, isCreated: false})
//   else return Response.json({ status:200, isCreated: true});
// }