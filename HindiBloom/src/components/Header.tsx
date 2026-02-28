"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "./Button";

export const Header = () => {
  const { data: session } = useSession();

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-indigo-600">🌸</div>
            <span className="font-bold text-xl text-gray-900">HindiBloom</span>
          </Link>

          {/* Navigation Links */}
          <nav className="flex gap-6 items-center">
            {session ? (
              <>
                <Link
                  href="/home"
                  className="text-gray-700 hover:text-indigo-600 font-medium"
                >
                  Home
                </Link>
                <Link
                  href="/lessons"
                  className="text-gray-700 hover:text-indigo-600 font-medium"
                >
                  Lessons
                </Link>
                <Link
                  href="/vocabulary"
                  className="text-gray-700 hover:text-indigo-600 font-medium"
                >
                  Vocabulary
                </Link>
                <Link
                  href="/review"
                  className="text-gray-700 hover:text-indigo-600 font-medium"
                >
                  Review
                </Link>

                {/* User Menu */}
                <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">{session.user?.name}</p>
                    <p className="text-gray-600">{session.user?.email}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => signOut()}
                  >
                    Sign Out
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
