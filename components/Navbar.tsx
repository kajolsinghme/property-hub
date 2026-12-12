"use client";

import { auth } from "@/lib/firebase";
import { onAuthStateChanged, type User, signOut } from "firebase/auth";
import Link from "next/link";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      console.log("auth state changed", currentUser);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleLogout = async() => {
    try{
        await signOut(auth)
    }
    catch(error){
        console.error(error instanceof Error ? error.message : "Error signing out:");
    }
  }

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
          {loading ? (
            <span>Loading...</span>
          ) : user ? (
            <div className="relative group">
              <button className="px-4 py-2 rounded-lg bg-purple-100 text-purple-700 font-medium">
                Profile
              </button>

              <div className="hidden group-hover:block absolute right-0 top-full pt-2 w-48 z-50">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-gray-700 hover:bg-purple-50"
                  >
                    My Profile
                  </Link>

                  <Link
                    href="/my-listings"
                    className="block px-4 py-2 text-gray-700 hover:bg-purple-50"
                  >
                    My Listings
                  </Link>

                  <Link
                    href="/saved-properties"
                    className="block px-4 py-2 text-gray-700 hover:bg-purple-50"
                  >
                    Saved Properties
                  </Link>

                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 cursor-pointer">
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-purple-100 text-purple-700 font-medium"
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
