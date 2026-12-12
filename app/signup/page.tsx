"use client";

import { auth } from "@/lib/firebase";
import axios from "axios";
import { createUserWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleFormData: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();

    const passwordMatch = formData.password === formData.confirmPassword;
    if (!passwordMatch) {
      setError("Passwords don't match");
      return;
    }

    setError(null);

    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );
      const user = userCredential.user;
      const idToken = await user.getIdToken();

      const response = await axios.post("/api/auth/signup", {
        name: formData.name,
        idToken,
      });

      if (response.status === 201) {
        router.push("/");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || "Something went wrong");
      } else {
        setError(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading ? (
        <h1>Laoding... </h1>
      ) : (
        <div className="min-h-screen flex justify-center items-center px-4 py-8 bg-purple-50">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 px-8 py-10 w-full max-w-md rounded-2xl shadow-lg bg-white border border-purple-100"
          >
            <div className="text-center mb-2">
              <h1 className="font-bold text-3xl text-gray-900 mb-2">
                Welcome to Property Hub
              </h1>
              <p className="text-sm text-gray-500">
                Create an account to get started.
              </p>
            </div>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Enter your full name"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Enter your email address"
              required
            />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Enter your password"
              required
            />

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Confirm your password"
              required
            />

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors duration-200 cursor-pointer"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-purple-600 font-semibold hover:text-purple-700"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      )}
    </>
  );
};

export default Signup;
