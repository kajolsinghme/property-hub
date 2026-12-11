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
        <div className="w-screen h-screen flex justify-center items-center px-4">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 px-8 py-10 w-full max-w-md rounded-lg shadow-sm bg-gray-100 "
          >
            <h1 className="text-center font-bold text-2xl mb-4">
              Welcome to Property Loop
            </h1>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your full name"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your email"
              required
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your password"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleFormData}
              className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Confirm your password"
              required
            />
            <p className="text-sm text-red-600">{error}</p>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-purple-600 mt-4 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 cursor-pointer"
            >
              {loading ? "Submitting..." : "Create Account"}
            </button>
            <p className="text-center">
              Already have an account?{" "}
              <Link href="/login" className="text-purple-600">
                Login{" "}
              </Link>
            </p>
          </form>
        </div>
      )}
    </>
  );
};

export default Signup;
