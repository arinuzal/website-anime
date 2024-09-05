import { authUserSession } from "@/libs/auth-libs";
import Image from "next/image";
import Link from "next/link";

const Page = async () => {
  const session = await authUserSession();
  const user = session?.user;

  return (
    <div className="bg-color-tersier text-color-primary flex justify-center items-center min-h-screen">
      <div className="bg-color-primary rounded-lg overflow-hidden shadow-lg w-72">
        <h3 className="pb-5 pt-5 text-color-dark text-2xl font-bold w-full flex justify-center">
          PROFILE
        </h3>
        <div className="flex justify-center items-center">
          <Image
            className="imageDashboard"
            src={user?.image}
            alt="..."
            width={250}
            height={250}
          />
        </div>
        <h5 className="flex justify-center pt-5 font-bold text-xl text-color-dark">
          {user?.name}
        </h5>
        <h5 className="flex justify-center pb-5 font-bold text-color-dark">
          {user?.email}
        </h5>
        <Link
          href="/users/dashboard/bookmark"
          className="flex justify-center px-4 py-2 bg-color-dark text-color-primary font-bold hover:bg-color-accent transition-all"
        >
          Bookmark
        </Link>
        <Link
          href="/users/dashboard/comment"
          className="flex justify-center px-4 py-2 bg-color-dark text-color-primary font-bold hover:bg-color-accent transition-all"
        >
          My Comment
        </Link>
      </div>
    </div>
  );
};
export default Page;
