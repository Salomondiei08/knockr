"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  const { userId } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white">
            ⚡ Knockr
          </div>
          {userId ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="btn-primary text-sm">
                Dashboard
              </Link>
              <UserButton />
            </div>
          ) : (
            <Link href="/sign-in" className="btn-primary">
              Sign In
            </Link>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            AI-Generated Video Pitches for Every Lead
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Transform properties into personalized video pitches. Knockr analyzes real property imagery, generates before/after visuals, and produces a complete pitch package ready to send.
          </p>
          {!userId ? (
            <Link href="/sign-up" className="btn-primary text-lg">
              Get Started Free
            </Link>
          ) : (
            <Link href="/dashboard" className="btn-primary text-lg">
              Go to Dashboard
            </Link>
          )}
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-2">🗺️ Draw Service Area</h3>
            <p className="text-slate-400">
              Define your service area on an interactive map. Knockr scans every property automatically.
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-2">🎬 AI Video Generation</h3>
            <p className="text-slate-400">
              Seedance generates cinematic before/after videos showing your work on their actual property.
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-2">📧 Personalized Pitches</h3>
            <p className="text-slate-400">
              Complete pitch packages with video, email, quote, and homeowner contact details. Send in one click.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
