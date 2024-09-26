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
  } = await request.json();

  let data, createRecord 

  if (type === "comment") {
    data = { username, comment, anime_title, anime_mal_id, user_email };
    createRecord = await prisma.comment.create({ data });
  } else if (type === "replyComment") {
    data = { username, comment, replyComment, anime_title, anime_mal_id, user_email }
    createRecord = await prisma.replyComment.create({ data });
  }

  if (!createRecord) {
    return new Response(JSON.stringify({ status: 500, isCreated: false }), { status: 500 });
  } else {
    return new Response(JSON.stringify({ status: 200, isCreated: true }), { status: 200 });
  }
}

//   if (!createComment) return Response.json({ status: 500, isCreated: false });
//   else return Response.json({ status: 200, isCreated: true });
// }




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
