"use client";

import Link from "next/link";
import { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleFormData: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
  };

  return (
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
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleFormData}
          className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Enter your email"
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleFormData}
          className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Enter your password"
        />
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleFormData}
          className="w-full h-12 px-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Confirm your password"
        />
        <button
          type="submit"
          className="w-full h-10 bg-purple-600 mt-4 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 cursor-pointer"
        >
          Create Account
        </button>
        <p className="text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-purple-600">
            Login{" "}
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
