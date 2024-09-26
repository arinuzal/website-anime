import prisma from "@/libs/prisma";

export async function POST(request) {
  const {
    type,
    username,
    comment,
    replyComment,
    anime_title,
    anime_mal_id,
    user_email,
    commentId,
  } = await request.json();

  let data, createComment 

  if (type === "comment") {
    data = { username, comment, anime_title, anime_mal_id, user_email };
    createComment = await prisma.comment.create({ data });
  } else if (type === "replyComment") {
    data = { username, commentId, comment, replyComment, anime_title, anime_mal_id, user_email }
    createComment = await prisma.replyComment.create({ data });
  }

  if (!createComment) return Response.json({ status: 500, isCreated: false });
  else return Response.json({ status: 200, isCreated: true });
}




// import prisma from "@/libs/prisma";

// export async function POST(request) {
//   const {
//     username,
//     comment,
//     anime_title,
//     anime_mal_id,
//     user_email,
//   } = await request.json();

//   const data = { username, comment, anime_title, anime_mal_id, user_email };

//   const createComment = await prisma.comment.create({ data });

//   if (!createComment) return Response.json({ status: 500, isCreated: false });
//   else return Response.json({ status: 200, isCreated: true });
// }
