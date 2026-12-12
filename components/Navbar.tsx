"use client";

import { auth } from "@/lib/firebase";
import { onAuthStateChanged, type User } from "firebase/auth";
import Link from "next/link";
import { useEffect, useState } from "react";


const Navbar = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
        setUser(currentUser)
        setLoading(false)
        console.log("auth state changed", currentUser);
    })

    return () => {
        unsubscribe()
    }
  }, [])

  return (
    <nav className="w-full bg-white border-b border-gray-200 md:px-12 py-2 ">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="font-bold text-2xl text-purple-700">
          Property Hub
        </Link>

        <div className="hidden md:flex gap-4 items-center text-gray-600 font-medium">
          <Link href="/" className="hover:text-purple-600 transition-colors">
            Home
          </Link>
          <Link
            href="/about"
            className="hover:text-purple-600 transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:text-purple-600 transition-colors"
          >
            Contact
          </Link>
        </div>
        <div className="flex items-center gap-3">
          {loading ? (<span>Loading...</span>) : user ? (
            <button className="px-4 py-2 rounded-lg bg-purple-100 text-purple-700 font-medium">
              Profile
            </button>
          ) : (
            <Link
              href="/login"
              className="px-4 rounded-lg bg-purple-100 text-purple-700 font-medium"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
