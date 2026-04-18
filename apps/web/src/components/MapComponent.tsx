"use client";

import { useState, useCallback } from "react";

interface Lead {
  id: string;
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
  confidence: number;
  address: string;
}

interface MapComponentProps {
  onAreaSelected?: (coordinates: number[][]) => void;
  leads?: Lead[];
}

export function MapComponent({ onAreaSelected, leads = [] }: MapComponentProps) {
  const [selectedArea, setSelectedArea] = useState<number[][]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleAddPoint = useCallback((lat: number, lng: number) => {
    setSelectedArea((prev) => [...prev, [lat, lng]]);
  }, []);

  const handleClearArea = useCallback(() => {
    setSelectedArea([]);
  }, []);

  const handleFinishArea = useCallback(() => {
    if (selectedArea.length >= 3) {
      onAreaSelected?.(selectedArea);
      setSelectedArea([]);
    }
  }, [selectedArea, onAreaSelected]);

  return (
    <div className="w-full h-full bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
      {/* Map Container Placeholder */}
      <div className="w-full h-96 bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center justify-center relative">
        {/* Legend */}
        <div className="absolute top-4 right-4 bg-slate-950 border border-slate-700 rounded p-3 text-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>High Confidence ({leads.filter((l) => l.confidence >= 4).length})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>Medium ({leads.filter((l) => l.confidence === 3).length})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span>Low ({leads.filter((l) => l.confidence < 3).length})</span>
          </div>
        </div>

        {/* Leads visualization */}
        <div className="absolute inset-0 flex items-center justify-center">
          {leads.length === 0 ? (
            <div className="text-center">
              <p className="text-slate-400 mb-4">
                {selectedArea.length > 0
                  ? `${selectedArea.length} points selected`
                  : "Draw a service area or enter property address to see leads"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="text-xs text-slate-300 bg-slate-800/50 px-2 py-1 rounded"
                >
                  📍 {lead.address} (confidence: {lead.confidence}/5)
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 left-4 space-x-2 flex">
          <button
            onClick={() => setIsDrawing(!isDrawing)}
            className={`btn-secondary text-xs py-1 px-3 ${isDrawing ? "bg-green-600" : ""}`}
          >
            {isDrawing ? "🎯 Drawing..." : "Draw Area"}
          </button>
          {selectedArea.length > 0 && (
            <>
              <button
                onClick={handleFinishArea}
                className="btn-primary text-xs py-1 px-3"
              >
                Finish ({selectedArea.length})
              </button>
              <button
                onClick={handleClearArea}
                className="btn-secondary text-xs py-1 px-3"
              >
                Clear
              </button>
            </>
          )}
        </div>
      </div>

      {/* Property Input */}
      <div className="p-4 bg-slate-900 border-t border-slate-700">
        <label className="block text-sm text-slate-300 mb-2">Or enter property address:</label>
        <input
          type="text"
          placeholder="123 Main St, City, State 12345"
          className="input-field text-sm"
        />
      </div>
    </div>
  );
}
