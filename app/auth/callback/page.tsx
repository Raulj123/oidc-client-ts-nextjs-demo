"use client";

import { AuthService } from "@/app/_services/AuthService";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const authService = AuthService.getInstance();
        await authService.callback();
        await authService.clearState();
        router.push("/home");
      } catch (err) {
        console.log(`oops ${err}`);
      }
    };
    handleCallback();
  }, [router]);

  return null;
}
