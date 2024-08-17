import prisma from "@/libs/prisma";

// export async function POST(request) {
//   const { anime_image, anime_title, anime_mal_id, user_email } = await request.json();
//   const data = { anime_image, anime_title, anime_mal_id, user_email }

//   const createBookmark = await prisma.bookmark.create( { data } )

//   if(!createBookmark) return Response.json({status: 500, isCreated: false})
//   else return Response.json({ status:200, isCreated: true});
      
// }


// POST method in API (Next.js)
export async function POST(request) {
  const { anime_image, anime_title, anime_mal_id, user_email } = await request.json();

  try {
    const createBookmark = await prisma.bookmark.create({
      data: { anime_image, anime_title, anime_mal_id, user_email },
    });

    if (createBookmark) {
      return new Response(JSON.stringify({ status: 200, isCreated: true }), { status: 200 });
    } else {
      return new Response(JSON.stringify({ status: 500, isCreated: false }), { status: 500 });
    }
  } catch (error) {
    console.error("Error creating bookmark:", error);
    return new Response(JSON.stringify({ status: 500, isCreated: false }), { status: 500 });
  }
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
