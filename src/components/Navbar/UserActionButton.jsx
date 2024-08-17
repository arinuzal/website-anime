import Link from "next/link";
import { authUserSession } from "@/libs/auth-libs";

export const UserActionButton = async () => {
  const user = await authUserSession();
 
  const actionLabel = user ? "SIGN OUT" : "SIGN IN";
  const actionURL = user ? "/api/auth/signout" : "/api/auth/signin";

  return (
    // 44
    <div className="flex justify-center items-center absolute right-3 w-72">
      {user ? (
        <div className="absolute rounded right-32 font-bold text-lg text-color-primary bg-color-secondary px-6 py-3 hover:bg-color-accent transition-all">
          <Link href="/users/dashboard">DASHBOARD</Link>
        </div>
      ) : null}

      <Link
        href={actionURL}

        className="rounded mr-3 absolute right-0 font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all"
      >
        {actionLabel}
      </Link>
    </div>
  );
};
export default UserActionButton;
