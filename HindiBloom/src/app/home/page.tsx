"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/Card";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    } else if (status === "authenticated") {
      // Check if user has completed onboarding
      // For now, we'll just mark loading as done
      setIsLoading(false);
    }
  }, [status, router]);

  if (status === "loading" || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {session.user?.name}! 🌸</h1>
          <p className="text-indigo-100">
            Ready to continue your Hindi learning journey?
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600">0</div>
                <p className="text-gray-600 text-sm mt-2">Current Streak</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600">0</div>
                <p className="text-gray-600 text-sm mt-2">Lessons Complete</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600">0</div>
                <p className="text-gray-600 text-sm mt-2">Items for Review</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Continue Learning */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Continue Lesson</CardTitle>
                <CardDescription>
                  Pick up where you left off
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <h3 className="font-semibold text-gray-900">Lesson 1: Hello & Goodbye</h3>
                    <p className="text-sm text-gray-600">नमस्ते · namaste</p>
                  </div>
                  <Link href="/lessons/1">
                    <Button variant="outline" size="sm">
                      Resume
                    </Button>
                  </Link>
                </div>

                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">
                    No lesson in progress. Start your first lesson!
                  </p>
                  <Link href="/lessons" className="mt-4 inline-block">
                    <Button>Browse Lessons</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Available Lessons */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>All Lessons</CardTitle>
                <CardDescription>
                  10 beginner-friendly lesson packs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    "Hello & Goodbye",
                    "Yes, No, Please, Sorry",
                    "Introductions",
                    "Basic Questions",
                    "Numbers 1–10",
                    "I Want / I Need",
                    "Ordering Food",
                    "Directions",
                    "Time Basics",
                    "Mini Dialogues",
                  ].map((title, idx) => (
                    <Link
                      key={idx}
                      href={`/lessons/${idx + 1}`}
                      className="block"
                    >
                      <div className="p-3 rounded-lg border border-gray-200 hover:bg-indigo-50 hover:border-indigo-300 transition-colors">
                        <p className="font-medium text-gray-900">
                          Lesson {idx + 1}: {title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Review Queue */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Review Due</CardTitle>
                <CardDescription>
                  Spaced repetition practice
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">
                    Complete lessons to start your review queue
                  </p>
                </div>
                <Link href="/review" className="block">
                  <Button variant="outline" className="w-full">
                    Go to Review
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Vocabulary Search */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Vocabulary</CardTitle>
                <CardDescription>
                  Browse all words and phrases
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/vocabulary" className="block">
                  <Button variant="outline" className="w-full">
                    Open Vocabulary
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Settings */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <Link href="/settings" className="block">
                  <Button variant="ghost" className="w-full">
                    Manage Preferences
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
