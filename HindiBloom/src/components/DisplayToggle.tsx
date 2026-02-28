import React from "react";

type DisplayMode = "devanagari" | "transliteration" | "both";

interface DisplayToggleProps {
  value: DisplayMode;
  onChange: (mode: DisplayMode) => void;
}

export const DisplayToggle = ({ value, onChange }: DisplayToggleProps) => {
  const modes: { value: DisplayMode; label: string; icon: string }[] = [
    { value: "devanagari", label: "हि", icon: "Devanagari" },
    { value: "transliteration", label: "hi", icon: "Transliteration" },
    { value: "both", label: "हि/hi", icon: "Both" },
  ];

  return (
    <div className="flex gap-2 bg-gray-100 p-1 rounded-lg inline-flex">
      {modes.map((mode) => (
        <button
          key={mode.value}
          onClick={() => onChange(mode.value)}
          className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
            value === mode.value
              ? "bg-indigo-600 text-white"
              : "text-gray-700 hover:bg-gray-200"
          }`}
          title={mode.icon}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
};
