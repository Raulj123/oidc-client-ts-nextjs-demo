"use client";

import { useEffect, useState } from "react";
import { AuthService } from "../_services/AuthService";
import { User } from "oidc-client-ts";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      console.log("out");
      const authService = new AuthService();
      await authService.signOut();
      router.push("/");
    } catch (err) {
      console.log(`oops ${err}`);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      const authService = new AuthService();
      const fetchedUser = await authService.getUser();
      console.log("USER", fetchedUser);
      setUser(fetchedUser);
    };
    fetchUser();
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-center">
        {user && (
          <>
            <Image
              src={user.profile.picture?.toString() ?? ""}
              alt={user.profile.name ?? ""}
              className="mx-auto rounded-full mb-4"
              width={100}
              height={100}
            />
            <h1 className="mb-4 text-2xl font-bold">
              Hi {user.profile.name} 😄
            </h1>
            <button
              className="cursor-pointer px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              onClick={handleSignOut}
            >
              Sign Out
            </button>
          </>
        )}
      </div>
    </div>
  );
}
