"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { Button } from "@/components/Button";
import { DisplayToggle } from "@/components/DisplayToggle";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/Card";

type DisplayMode = "devanagari" | "transliteration" | "both";

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [step, setStep] = useState(1);
  const [dailyGoal, setDailyGoal] = useState(5);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("both");
  const [wantsSpeaking, setWantsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!session) {
    return null;
  }

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      // TODO: Save onboarding preferences to user profile
      // For now, we'll just redirect to home
      router.push("/home");
    } catch (error) {
      console.error("Onboarding error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-8 flex justify-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-8 rounded-full transition-colors ${
                s <= step ? "bg-indigo-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Welcome to HindiBloom! 🌸</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Let's personalize your learning experience. We'll ask you a few quick questions to get you started.
              </p>
              <p className="text-gray-600 text-sm">
                You can change these settings anytime from your profile.
              </p>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => setStep(2)}
                className="w-full"
              >
                Let's Go!
              </Button>
            </CardFooter>
          </Card>
        )}

        {/* Step 2: Daily Goal */}
        {step === 2 && (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>How much time can you commit daily?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 text-sm">
                Choose a realistic goal - you can always adjust it later!
              </p>
              <div className="space-y-2">
                {[5, 10, 15].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setDailyGoal(mins)}
                    className={`w-full p-4 rounded-lg border-2 transition-colors text-left ${
                      dailyGoal === mins
                        ? "border-indigo-600 bg-indigo-50"
                        : "border-gray-200 hover:border-indigo-300"
                    }`}
                  >
                    <div className="font-semibold text-gray-900">{mins} minutes</div>
                    <div className="text-sm text-gray-600">
                      {mins === 5
                        ? "Quick daily boost"
                        : mins === 10
                          ? "Solid daily practice"
                          : "Deep learning / practice"}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="secondary"
                onClick={() => setStep(1)}
                className="flex-1 mr-2"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1"
              >
                Next
              </Button>
            </CardFooter>
          </Card>
        )}

        {/* Step 3: Display & Preferences */}
        {step === 3 && (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Customize Your Display</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  How would you like to see Hindi text?
                </label>
                <DisplayToggle value={displayMode} onChange={setDisplayMode} />
                <p className="text-xs text-gray-600 mt-2">
                  You can toggle this anytime while learning
                </p>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wantsSpeaking}
                    onChange={(e) => setWantsSpeaking(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <div>
                    <div className="font-medium text-gray-900">
                      I want speaking practice
                    </div>
                    <div className="text-xs text-gray-600">
                      Coming soon - we're working on this!
                    </div>
                  </div>
                </label>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="secondary"
                onClick={() => setStep(2)}
                className="flex-1 mr-2"
              >
                Back
              </Button>
              <Button
                onClick={handleComplete}
                isLoading={isLoading}
                className="flex-1"
              >
                Start Learning!
              </Button>
            </CardFooter>
          </Card>
        )}

        <p className="text-center text-gray-600 text-sm mt-8">
          Step {step} of 3
        </p>
      </div>
    </div>
  );
}
