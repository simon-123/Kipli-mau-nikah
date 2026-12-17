"use client";

import React from "react";
import { Volume2, VolumeX, Disc3 } from "lucide-react";

export function MusicPlayer({
  playing,
  onToggle,
  surfaceColor,
  textColor,
  accentColor,
  borderColor,
  trackLabel = "Nocturne in Ivory — Ambient Piano",
}: {
  playing: boolean;
  onToggle: () => void;
  surfaceColor: string;
  textColor: string;
  accentColor: string;
  borderColor: string;
  trackLabel?: string;
}) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? "Matikan musik latar" : "Putar musik latar"}
        className="group flex items-center gap-3 rounded-full pl-2 pr-4 py-2 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
        style={{
          backgroundColor: surfaceColor,
          color: textColor,
          border: `1px solid ${borderColor}`,
        }}
      >
        <span
          className="relative flex items-center justify-center w-9 h-9 rounded-full"
          style={{ backgroundColor: accentColor, color: "#FAF7F2" }}
        >
          <Disc3
            className={`w-5 h-5 ${playing ? "animate-vinyl" : "animate-vinyl-paused"}`}
          />
        </span>

        <div className="hidden sm:flex flex-col text-left leading-tight">
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-65">
            {playing ? "Now Playing" : "Audio Paused"}
          </span>
          <span className="text-xs font-medium max-w-[165px] truncate">
            {trackLabel}
          </span>
        </div>

        <span className="flex items-center gap-1 ml-0.5">
          {playing ? (
            <Volume2 className="w-4 h-4 opacity-80" />
          ) : (
            <VolumeX className="w-4 h-4 opacity-60" />
          )}
        </span>
      </button>
    </div>
  );
}
