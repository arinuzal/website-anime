import prisma from "@/libs/prisma";

export async function POST(request) {
  const { anime_image, anime_title, anime_mal_id, user_email } = await request.json();
  const data = { anime_image, anime_title, anime_mal_id, user_email }

  const createBookmark = await prisma.bookmark.create( { data } )
    
  if(!createBookmark) return Response.json({status: 500, isCreated: false})
  else return Response.json({ status:200, isCreated: true});
}
