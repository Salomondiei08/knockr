"use client";

import { useState } from "react";
import { VideoPlayer } from "./VideoPlayer";

interface LeadDetailViewProps {
  lead: {
    id: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    homeownerName: string;
    latitude: number;
    longitude: number;
    streetViewImage: string;
    confidence: number;
    opportunity: string;
    reasoning: string;
  };
  onClose?: () => void;
}

export function LeadDetailView({ lead, onClose }: LeadDetailViewProps) {
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [pitch, setPitch] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"analysis" | "video" | "pitch">(
    "analysis"
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-lg max-w-3xl w-full max-h-96 overflow-y-auto border border-slate-800">
        {/* Header */}
        <div className="sticky top-0 bg-slate-950 border-b border-slate-800 p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">{lead.address}</h2>
            <p className="text-slate-400 text-sm">
              {lead.city}, {lead.state} {lead.zip}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/50">
          {(["analysis", "video", "pitch"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 text-sm font-medium transition ${
                activeTab === tab
                  ? "text-green-500 border-b-2 border-green-600"
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              {tab === "analysis" && "📊 Analysis"}
              {tab === "video" && "🎬 Video"}
              {tab === "pitch" && "📧 Pitch"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === "analysis" && (
            <div className="space-y-4">
              <div>
                <img
                  src={lead.streetViewImage}
                  alt="Property"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Confidence Score</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-green-600 h-full"
                        style={{ width: `${(lead.confidence / 5) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-white font-semibold">{lead.confidence}/5</span>
                  </div>
                </div>

                <div>
                  <p className="text-slate-400 text-sm mb-1">Opportunity Type</p>
                  <p className="text-white font-semibold">{lead.opportunity}</p>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-1">Reasoning</p>
                <p className="text-slate-300">{lead.reasoning}</p>
              </div>

              <button
                onClick={async () => {
                  setLoading(true);
                  setActiveTab("video");
                  // Trigger video generation
                  setLoading(false);
                }}
                className="btn-primary w-full"
              >
                Generate Video Pitch →
              </button>
            </div>
          )}

          {activeTab === "video" && (
            <VideoPlayer
              videoUrl={videoUrl}
              title={`${lead.opportunity} Pitch`}
              address={lead.address}
              loading={loading}
              onSend={() => setActiveTab("pitch")}
            />
          )}

          {activeTab === "pitch" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Subject Line
                </label>
                <input
                  type="text"
                  placeholder="Perfect opportunity for your home"
                  defaultValue={`Hi ${lead.homeownerName}, Amazing opportunity for your property`}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Email Body
                </label>
                <textarea
                  rows={6}
                  placeholder="Personalized pitch..."
                  defaultValue={
                    pitch ||
                    `Hi ${lead.homeownerName},\n\nI noticed your property and saw a perfect opportunity for improvement...\n\nBest regards`
                  }
                  className="input-field resize-none"
                />
              </div>

              <button className="btn-primary w-full">Send Pitch Email</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
