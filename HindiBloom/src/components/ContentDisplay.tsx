import React from "react";

type DisplayMode = "devanagari" | "transliteration" | "both";

interface ContentDisplayProps {
  devanagari: string;
  transliteration: string;
  meaning?: string;
  displayMode: DisplayMode;
  className?: string;
  audioUrl?: string;
}

export const ContentDisplay = ({
  devanagari,
  transliteration,
  meaning,
  displayMode,
  className = "",
  audioUrl,
}: ContentDisplayProps) => {
  const renderContent = () => {
    switch (displayMode) {
      case "devanagari":
        return <div className="text-4xl font-bold text-indigo-900">{devanagari}</div>;
      case "transliteration":
        return <div className="text-4xl font-bold text-indigo-600">{transliteration}</div>;
      case "both":
        return (
          <div className="space-y-2">
            <div className="text-4xl font-bold text-indigo-900">{devanagari}</div>
            <div className="text-xl text-indigo-600">·</div>
            <div className="text-4xl font-bold text-indigo-600">{transliteration}</div>
          </div>
        );
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        {renderContent()}
      </div>

      {meaning && (
        <div className="text-center text-gray-700 text-lg">
          <p className="font-medium">{meaning}</p>
        </div>
      )}

      {audioUrl && (
        <div className="flex justify-center">
          <audio
            controls
            src={audioUrl}
            className="h-10"
          />
        </div>
      )}
    </div>
  );
};
