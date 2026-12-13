"use client";

import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleFormData: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );
      const user = userCredential.user;
      console.log("Signed in successfully:", user);
      router.push("/");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unexpected error occurred",
      );
    } finally {
      setFormData({ email: "", password: "" });
      setLoading(false);
    }
  };

  return (
    <>
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        <div className="min-h-screen flex justify-center items-center px-4 bg-purple-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white max-w-md w-full flex flex-col gap-5 rounded-2xl px-8 py-10 shadow-lg border border-purple-100"
          >
            <div className="text-center mb-2">
              <h1 className="font-bold text-3xl text-gray-900 mb-2">
                Welcome back!
              </h1>
              <p className="text-gray-500 text-sm">
                Sign in to continue to your account.
              </p>
            </div>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleFormData}
              placeholder="Enter your email address"
              required
              className="h-12 w-full border border-gray-300 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleFormData}
              placeholder="Enter your password"
              required
              className="h-12 w-full border border-gray-300 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors duration-200 cursor-pointer"
            >
              {loading ? "Signing you in..." : "Sign In"}
            </button>

            <p className="text-center text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-purple-600 font-semibold hover:text-purple-700"
              >
                Create an account
              </Link>
            </p>
          </form>
        </div>
      )}
    </>
  );
};

export default Login;
