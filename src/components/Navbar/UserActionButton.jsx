import Link from "next/link";
import { authUserSession } from "@/libs/auth-libs";

export const UserActionButton = async () => {
  const user = await authUserSession();

  const actionLabel = user ? "SIGN OUT" : "SIGN IN";
  const actionURL = user ? "/api/auth/signout" : "/api/auth/signin";

  return (
    <div className="flex justify-center items-center w-full lg:w-auto lg:mt-0 mt-4 px-4">
      <div className="flex flex-col lg:flex-row items-center gap-2">
        {user && (
          <div className="font-bold text-lg text-color-primary bg-color-secondary py-3 px-4 hover:bg-color-accent transition-all">
            <Link href="/users/dashboard">DASHBOARD</Link>
          </div>
        )}

        <Link
          href={actionURL}
          className="text-center w-36 rounded font-bold text-lg text-color-primary bg-color-dark py-3 px-4 hover:bg-color-accent transition-all"
        >
          {actionLabel}
        </Link>
      </div>
    </div>
  );
};

export default UserActionButton;