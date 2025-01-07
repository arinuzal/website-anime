import Link from "next/link";
import { authUserSession } from "@/libs/auth-libs";

export const UserActionButton = async () => {
  const user = await authUserSession();
 
  const actionLabel = user ? "SIGN OUT" : "SIGN IN";
  const actionURL = user ? "/api/auth/signout" : "/api/auth/signin";

  return (
    <div className="absolute lg:pt-0 pt-20 flex justify-center items-center lg:right-3 right-0 lg:w-72 w-full">
      <div className="flex items-center">
      {user ? (
        <div className="font-bold text-lg text-color-primary bg-color-secondary px-6 py-3 hover:bg-color-accent transition-all">
          <Link href="/users/dashboard">DASHBOARD</Link>
        </div>
      ) : null}

      <Link
        href={actionURL}
        
        className="text-center w-36 rounded font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all"
        >
        {actionLabel}
      </Link>
        </div>
    </div>
  );
};
export default UserActionButton;
