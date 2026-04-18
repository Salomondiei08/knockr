"use client";

import { useState } from "react";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  address: string;
  onSend?: () => void;
  loading?: boolean;
}

export function VideoPlayer({
  videoUrl,
  title,
  address,
  onSend,
  loading = false,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="card space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-slate-400 text-sm">{address}</p>
      </div>

      {/* Video Container */}
      <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
        {videoUrl ? (
          <>
            <video
              src={videoUrl}
              className="w-full h-full"
              controls
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer hover:bg-black/60 transition">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition"
                >
                  <span className="text-white text-2xl">▶</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            <div className="text-center">
              <p className="mb-2">Generating video...</p>
              <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onSend}
          disabled={!videoUrl || loading}
          className="btn-primary flex-1 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Pitch"}
        </button>
        <button className="btn-secondary flex-1">Edit Pitch</button>
        <button className="btn-secondary flex-1">Regenerate</button>
      </div>
    </div>
  );
}
