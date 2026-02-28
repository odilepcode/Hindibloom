"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/Button";
import Link from "next/link";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/home");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Learn Hindi in 5 Minutes a Day
              </h1>
              <p className="text-xl text-gray-600">
                Master Hindi with HindiBloom. From greetings to conversations, learn at your pace with interactive lessons, spaced repetition, and audio guidance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Learning Free
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Sign In
                </Button>
              </Link>
            </div>

            <div className="space-y-3 text-gray-700">
              <p className="flex items-center gap-2">
                <span className="text-xl">✓</span> Interactive lessons with audio
              </p>
              <p className="flex items-center gap-2">
                <span className="text-xl">✓</span> Devanagari ↔ Transliteration toggle
              </p>
              <p className="flex items-center gap-2">
                <span className="text-xl">✓</span> Spaced repetition for lasting retention
              </p>
              <p className="flex items-center gap-2">
                <span className="text-xl">✓</span> Beginner to advanced progression
              </p>
            </div>
          </div>

          {/* Right Visual */}
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-12 border border-indigo-200">
            <div className="text-center space-y-4">
              <div className="text-6xl mb-4">🌸</div>
              <div className="text-5xl font-bold text-indigo-900 mb-2">नमस्ते</div>
              <div className="text-2xl text-indigo-600">namaste</div>
              <div className="text-lg text-gray-600 mt-4">Hello / Goodbye (respectful)</div>
              <div className="mt-6 p-4 bg-white rounded-lg border border-indigo-200">
                <p className="text-sm text-gray-600">Tap to see Devanagari script, transliteration, or both</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why HindiBloom?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "📚",
                title: "Structured Learning",
                desc: "10 lesson packs covering travel & life basics, from greetings to ordering food",
              },
              {
                icon: "🎧",
                title: "Audio Guidance",
                desc: "Native pronunciation on every word and sentence to perfect your accent",
              },
              {
                icon: "🔄",
                title: "Spaced Repetition",
                desc: "Smart algorithm ensures you retain what matters with effortless review",
              },
              {
                icon: "✨",
                title: "Multiple Display Modes",
                desc: "Toggle between Devanagari, transliteration, or both at any time",
              },
              {
                icon: "🎯",
                title: "Progressive Difficulty",
                desc: "Start with tapping exercises, graduate to typing Hindi directly",
              },
              {
                icon: "📊",
                title: "Track Progress",
                desc: "See your streak, completed lessons, and weak areas at a glance",
              },
            ].map((feature, idx) => (
              <div key={idx} className="p-6 border border-gray-200 rounded-lg">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to bloom? 🌸</h2>
          <p className="text-xl text-indigo-100 mb-8">
            Start your Hindi learning journey today
          </p>
          <Link href="/auth/signup">
            <Button
              size="lg"
              variant="secondary"
              className="text-indigo-600 font-bold"
            >
              Sign Up for Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
