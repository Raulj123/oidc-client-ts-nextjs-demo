"use client";

import { AuthService } from "./_services/AuthService";

export default function Home() {
  const handleLogin = async () => {
    try {
      const authService = new AuthService();
      await authService.login();
    } catch (err) {
      console.log(`oops ${err}`);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-center">
        <h1 className="mb-4 text-2xl font-bold">
          oidc-client-ts Nextjs demo app
        </h1>
        <button
          className="cursor-pointer px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          onClick={handleLogin}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
