"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ContentDisplay } from "@/components/ContentDisplay";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import type { DisplayMode } from "@/types";
import { DisplayToggle } from "@/components/DisplayToggle";

interface ReviewItem {
  reviewStateId: string;
  itemId: string;
  devanagari: string;
  transliteration: string;
  meaning: string;
  audioUrl?: string;
  dueAt: string;
  ease: number;
  interval: number;
}

export default function ReviewPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [displayMode, setDisplayMode] = useState<DisplayMode>("both");
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    correct: 0,
    total: 0,
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
      return;
    }

    if (status === "authenticated") {
      fetchReviewItems();
    }
  }, [status, router]);

  const fetchReviewItems = async () => {
    try {
      const response = await fetch("/api/review");
      if (!response.ok) throw new Error("Failed to fetch review items");
      const data = await response.json();
      setItems(data.items || []);
    } catch (error) {
      console.error("Error fetching review items:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResponse = async (
    quality: "again" | "hard" | "good" | "easy"
  ) => {
    if (currentIndex >= items.length) return;

    setIsSubmitting(true);
    const item = items[currentIndex];
    const isCorrect = quality !== "again";

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewStateId: item.reviewStateId,
          itemId: item.itemId,
          quality,
          userResponse: item.devanagari,
          exerciseType: "review",
          errorCategory: null,
        }),
      });

      if (!response.ok) throw new Error("Failed to save review");

      // Update stats
      setSessionStats({
        correct: sessionStats.correct + (isCorrect ? 1 : 0),
        total: sessionStats.total + 1,
      });

      // Move to next item
      if (currentIndex + 1 >= items.length) {
        // Session complete
        setTimeout(() => {
          router.push(
            `/review/complete?correct=${sessionStats.correct + (isCorrect ? 1 : 0)}&total=${sessionStats.total + 1}`
          );
        }, 1000);
      } else {
        setCurrentIndex(currentIndex + 1);
        setRevealed(false);
      }
    } catch (error) {
      console.error("Error saving review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading lessons...</p>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center p-12">
            <div className="text-5xl mb-4">✨</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              All caught up!
            </h1>
            <p className="text-gray-600 mb-6">
              You have no items due for review right now. Keep learning lessons
              to build your review queue!
            </p>
            <Button onClick={() => router.push("/lessons")}>
              Browse Lessons
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const currentItem = items[currentIndex];
  const progress = ((currentIndex + 1) / items.length) * 100;

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Review</h1>
            <p className="text-gray-600">
              {currentIndex + 1} of {items.length}
            </p>
          </div>
          <DisplayToggle value={displayMode} onChange={setDisplayMode} />
        </div>

        {/* Session Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {sessionStats.correct}
            </p>
            <p className="text-xs text-gray-600">Correct</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold text-gray-600">
              {sessionStats.total}
            </p>
            <p className="text-xs text-gray-600">Total</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold text-indigo-600">
              {sessionStats.total > 0
                ? Math.round(
                    (sessionStats.correct / sessionStats.total) * 100
                  )
                : 0}
              %
            </p>
            <p className="text-xs text-gray-600">Accuracy</p>
          </Card>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Flashcard */}
        <Card className="p-8">
          {!revealed ? (
            <div className="space-y-6">
              <p className="text-center text-gray-600 font-medium">
                Do you remember this?
              </p>
              <div className="text-center">
                <p className="text-lg text-gray-700 font-medium mb-4">
                  {currentItem.meaning}
                </p>
                {currentItem.audioUrl && (
                  <div className="flex justify-center mb-4">
                    <audio
                      controls
                      src={currentItem.audioUrl}
                      className="h-10"
                    />
                  </div>
                )}
              </div>
              <Button
                onClick={() => setRevealed(true)}
                size="lg"
                className="w-full"
              >
                Reveal Answer
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <ContentDisplay
                devanagari={currentItem.devanagari}
                transliteration={currentItem.transliteration}
                meaning={currentItem.meaning}
                displayMode={displayMode}
                audioUrl={currentItem.audioUrl}
              />

              {/* Response Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="secondary"
                  onClick={() => handleResponse("again")}
                  disabled={isSubmitting}
                  className="border-2 border-red-500 text-red-600"
                >
                  ✗ Again
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleResponse("hard")}
                  disabled={isSubmitting}
                  className="border-2 border-yellow-500 text-yellow-600"
                >
                  ~ Hard
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleResponse("good")}
                  disabled={isSubmitting}
                  className="border-2 border-blue-500 text-blue-600"
                >
                  ✓ Good
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleResponse("easy")}
                  disabled={isSubmitting}
                  className="border-2 border-green-500 text-green-600"
                >
                  ✓✓ Easy
                </Button>
              </div>

              <p className="text-xs text-center text-gray-500">
                How well did you remember this?
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
