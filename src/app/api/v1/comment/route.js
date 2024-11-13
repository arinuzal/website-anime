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

