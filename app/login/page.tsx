"use client";

import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormData: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setFormData((prev) => ({...prev, [e.target.name]: e.target.value}))
  }

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = async(e) => {
    e.preventDefault()

    try{
        setLoading(true)
        const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password)
        const user = userCredential.user
        console.log("Signed in successfully:", user);
    }
    catch(error){
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
    }
    finally{
        setLoading(false)
    }
  };
  return (
    <>
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        <div className="w-screen h-screen flex justify-center items-center px-4">
          <form
            onSubmit={handleSubmit}
            className="bg-gray-100 max-w-md w-full flex flex-col gap-4 rpunded-lg px-10 py-12"
          >
            <h1 className="text-center font-bold text-2xl mb-4">
              Sign in to your account
            </h1>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleFormData}
              placeholder="Enter your email"
              required
              className="bg-white h-12 w-full border border-gray-300 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleFormData}
              placeholder="Enter your password"
              required
              className="bg-white h-12 w-full border border-gray-300 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <p className="text-red-500 text-sm">{error}</p>
            <button
              type="submit"
              className="w-full h-12 mt-4 bg-purple-600 text-white rounded-lg cursor-pointer hover:bg-purple-700"
            >
              Login
            </button>
            <p className="text-center">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-purple-600">
                Create Account{" "}
              </Link>
            </p>{" "}
          </form>
        </div>
      )}
    </>
  );
};

export default Login;
