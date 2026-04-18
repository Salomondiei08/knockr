"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MapComponent } from "@/components/MapComponent";
import { LeadDetailView } from "@/components/LeadDetailView";

interface Lead {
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
}

export default function Dashboard() {
  const { userId } = useAuth();
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [stats, setStats] = useState({ total: 0, sent: 0, replies: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) {
      router.push("/sign-in");
    }
  }, [userId, router]);

  const handleAreaSelected = async (coordinates: number[][]) => {
    setLoading(true);
    try {
      // TODO: Call backend to scan area and find leads
      console.log("Scanning area:", coordinates);
      // Mock leads for demo
      setLeads([
        {
          id: "lead_1",
          address: "123 Main Street",
          city: "Springfield",
          state: "IL",
          zip: "62701",
          homeownerName: "John Smith",
          latitude: 39.7817,
          longitude: -89.65,
          streetViewImage: "https://via.placeholder.com/400x300",
          confidence: 4,
          opportunity: "Pool Installation",
          reasoning: "Backyard has adequate space and no existing pool",
        },
        {
          id: "lead_2",
          address: "456 Oak Avenue",
          city: "Springfield",
          state: "IL",
          zip: "62702",
          homeownerName: "Jane Doe",
          latitude: 39.7867,
          longitude: -89.64,
          streetViewImage: "https://via.placeholder.com/400x300",
          confidence: 3,
          opportunity: "Deck Building",
          reasoning: "Property has suitable backyard for deck addition",
        },
      ]);
      setStats({ total: 2, sent: 0, replies: 0 });
    } finally {
      setLoading(false);
    }
  };

  if (!userId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-white">📊 Dashboard</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card">
            <p className="text-slate-400 text-sm mb-2">Total Leads</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="card">
            <p className="text-slate-400 text-sm mb-2">Pitches Sent</p>
            <p className="text-3xl font-bold text-white">{stats.sent}</p>
          </div>
          <div className="card">
            <p className="text-slate-400 text-sm mb-2">Replies</p>
            <p className="text-3xl font-bold text-green-500">{stats.replies}</p>
          </div>
        </div>

        {/* Map Section */}
        <div className="mb-12">
          <div className="card p-0 overflow-hidden">
            <div className="p-6 bg-slate-900 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">🗺️ Service Area</h2>
              <p className="text-slate-400 text-sm mt-1">
                Draw a service area to automatically scan for property leads
              </p>
            </div>
            <MapComponent leads={leads} onAreaSelected={handleAreaSelected} />
          </div>
        </div>

        {/* Leads Section */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-6">📍 Recent Leads</h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-slate-400">Scanning properties...</p>
              </div>
            </div>
          ) : leads.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p>👈 Draw a service area on the map to find leads</p>
            </div>
          ) : (
            <div className="space-y-3">
              {leads.map((lead) => (
                <button
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="w-full text-left card hover:border-green-600 transition cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{lead.address}</h3>
                      <p className="text-slate-400 text-sm">
                        {lead.city}, {lead.state} {lead.zip}
                      </p>
                      <p className="text-slate-500 text-xs mt-2">{lead.opportunity}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-white">
                        {lead.confidence}/5
                      </div>
                      <div className="w-12 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                        <div
                          className={`h-full ${
                            lead.confidence >= 4
                              ? "bg-green-600"
                              : lead.confidence >= 3
                                ? "bg-yellow-500"
                                : "bg-gray-500"
                          }`}
                          style={{ width: `${(lead.confidence / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailView lead={selectedLead} onClose={() => setSelectedLead(null)} />
      )}
    </div>
  );
}
