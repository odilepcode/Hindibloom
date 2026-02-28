"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import type { DisplayMode } from "@/types";
import { DisplayToggle } from "@/components/DisplayToggle";
import { ContentDisplay } from "@/components/ContentDisplay";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";

interface LessonCard {
  id: string;
  cardType: string;
  order: number;
  promptEn?: string;
  promptDevanagari?: string;
  item: {
    id: string;
    devanagari: string;
    transliteration: string;
    meaning: string;
    audioUrl?: string;
  };
  options?: string[];
}

interface LessonPlayerProps {
  lessonId: string;
  cards: LessonCard[];
  lessonTitle: string;
}

export const LessonPlayer = ({
  lessonId,
  cards,
  lessonTitle,
}: LessonPlayerProps) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("both");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  if (!session || cards.length === 0) {
    return null;
  }

  const currentCard = cards[currentCardIndex];
  const isLastCard = currentCardIndex === cards.length - 1;

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
    setAnswered(true);
    // Check if answer is correct
    setIsCorrect(option === currentCard.item.devanagari);
  };

  const handleNext = () => {
    if (isLastCard) {
      // Lesson complete - redirect to home
      router.push("/home");
    } else {
      setCurrentCardIndex(currentCardIndex + 1);
      setSelectedOption(null);
      setAnswered(false);
      setIsCorrect(false);
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  const renderCardContent = () => {
    switch (currentCard.cardType) {
      case "teach_vocab":
        return (
          <div className="space-y-6">
            <ContentDisplay
              devanagari={currentCard.item.devanagari}
              transliteration={currentCard.item.transliteration}
              meaning={currentCard.item.meaning}
              displayMode={displayMode}
              audioUrl={currentCard.item.audioUrl}
            />
            <div className="text-center space-y-3">
              <p className="text-gray-600 font-medium">Learning new word</p>
              <Button onClick={handleNext} size="lg" className="w-full">
                Continue
              </Button>
            </div>
          </div>
        );

      case "mc_listen":
        return (
          <div className="space-y-6">
            <div>
              <p className="text-center text-gray-700 font-medium mb-4">
                {currentCard.promptEn || "Listen and choose"}
              </p>
              {currentCard.item.audioUrl && (
                <div className="flex justify-center">
                  <audio
                    controls
                    src={currentCard.item.audioUrl}
                    className="h-10"
                  />
                </div>
              )}
            </div>

            <div className="space-y-3">
              {currentCard.options?.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    !answered && handleSelectOption(option)
                  }
                  disabled={answered}
                  className={`p-4 rounded-lg border-2 text-left font-medium transition-all w-full ${
                    selectedOption === option
                      ? isCorrect
                        ? "border-green-500 bg-green-50 text-green-900"
                        : "border-red-500 bg-red-50 text-red-900"
                      : "border-gray-300 hover:border-indigo-300"
                  }`}
                >
                  {displayMode === "transliteration"
                    ? option
                    : option}
                </button>
              ))}
            </div>

            {answered && (
              <div className={`p-4 rounded-lg ${isCorrect ? "bg-green-100 text-green-900" : "bg-yellow-100 text-yellow-900"}`}>
                <p className="font-medium mb-2">
                  {isCorrect ? "✓ Excellent!" : "Not quite right. The answer is:"}
                </p>
                {!isCorrect && (
                  <p className="text-lg font-bold">
                    {currentCard.item.meaning}
                  </p>
                )}
              </div>
            )}

            {answered && (
              <Button onClick={handleNext} size="lg" className="w-full">
                {isLastCard ? "Finish Lesson" : "Next"}
              </Button>
            )}
          </div>
        );

      default:
        return (
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Card type: {currentCard.cardType}
            </p>
            <Button onClick={handleNext}>Continue</Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{lessonTitle}</h1>
            <p className="text-gray-600">
              Card {currentCardIndex + 1} of {cards.length}
            </p>
          </div>
          <DisplayToggle value={displayMode} onChange={setDisplayMode} />
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{
              width: `${((currentCardIndex + 1) / cards.length) * 100}%`,
            }}
          />
        </div>

        {/* Card Content */}
        <Card className="p-8">
          {renderCardContent()}
        </Card>

        {/* Navigation */}
        {answered && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleSkip}
              className="flex-1"
            >
              Skip
            </Button>
          </div>
        )}

        {!answered && currentCard.cardType === "teach_vocab" && (
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={handleSkip}
              className="flex-1"
            >
              Skip
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
