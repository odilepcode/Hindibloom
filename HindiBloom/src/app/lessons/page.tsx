"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/Card";

export default function LessonsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "loading" || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  const lessons = [
    { id: 1, title: "Hello & Goodbye", icon: "👋" },
    { id: 2, title: "Yes, No, Please, Sorry", icon: "🤝" },
    { id: 3, title: "Introductions", icon: "👤" },
    { id: 4, title: "Basic Questions", icon: "❓" },
    { id: 5, title: "Numbers 1–10", icon: "🔢" },
    { id: 6, title: "I Want / I Need", icon: "🙏" },
    { id: 7, title: "Ordering Food", icon: "🍽️" },
    { id: 8, title: "Directions", icon: "🗺️" },
    { id: 9, title: "Time Basics", icon: "⏰" },
    { id: 10, title: "Mini Dialogues", icon: "💬" },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Lessons</h1>
          <p className="text-gray-600">
            10 beginner-friendly lessons covering travel & life basics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
              <Card className="hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer h-full">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{lesson.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900 mb-1">
                        Lesson {lesson.id}
                      </h3>
                      <p className="text-gray-600 mb-4">{lesson.title}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Start Lesson
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
