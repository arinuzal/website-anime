import { authUserSession } from "@/libs/auth-libs";
import Image from "next/image";
import Link from "next/link";

const UserProfile = async () => {
  const session = await authUserSession();
  const user = session?.user;
  
  return (
    <>
      {user && (
        <Link href="/users/dashboard" className="absolute left-8 lg:top-auto top-5">
          <Image
            className="imageNavbar"
            src={user?.image}
            alt="..."
            width={350}
            height={350}
          />
        </Link>
      )}
    </>
  );
};
export default UserProfile;
