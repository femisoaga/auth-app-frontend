// src/app/onboarding/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isRequired } from "@/lib/validators";

export default function OnboardingPage() {
  const router = useRouter();
  const { currentUser, updateUser } = useAuth();

  // Step management for a simple 2-step onboarding
  const [step, setStep] = useState<number>(1);

  const [displayName, setDisplayName] = useState(currentUser?.profile?.displayName ?? "");
  const [displayNameError, setDisplayNameError] = useState("");

  const [bio, setBio] = useState(currentUser?.profile?.bio ?? "");

  const [timezone, setTimezone] = useState(currentUser?.profile?.timezone ?? "");
  const [timezoneError, setTimezoneError] = useState("");
  const [newsletter, setNewsletter] = useState<boolean>(!!currentUser?.profile?.timezone);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const clearIf = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    if (value) setter("");
  };

  const goNext = () => {
    if (step === 1) {
      const err = isRequired(displayName);
      setDisplayNameError(err);
      if (err) return;
      setStep(2);
    }
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const handleFinish = async () => {
    setFormError("");
    const tzErr = isRequired(timezone);
    setTimezoneError(tzErr);
    if (tzErr) return;

    setSubmitting(true);
    try {
      updateUser({
        profile: { displayName, bio, timezone },
        onboardingComplete: true,
      });
      router.push("/"); 
    } catch (err: any) {
      setFormError(err?.message || "Failed to complete onboarding");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = () => {
    updateUser({ onboardingComplete: true });
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white/90 border border-gray-200 shadow-sm rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Welcome{currentUser ? `, ${currentUser.firstName ?? ""}` : ""}</h1>
        <p className="text-sm text-gray-600 mb-6">Let's finish setting up your account.</p>

        {step === 1 && (
          <section className="space-y-4">
            <h2 className="text-lg font-medium text-gray-800">Profile</h2>

            <div>
              <label htmlFor="displayName" className="text-sm text-gray-700">Display name</label>
              <input
                id="displayName"
                value={displayName}
                onChange={(e) => { setDisplayName(e.target.value); clearIf(setDisplayNameError, displayNameError); }}
                className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${displayNameError ? "border-red-400" : "border-gray-200"}`}
                aria-invalid={!!displayNameError}
              />
              {displayNameError && <p role="alert" className="text-xs text-red-600 mt-1">{displayNameError}</p>}
            </div>

            <div>
              <label htmlFor="bio" className="text-sm text-gray-700">Short bio (optional)</label>
              <textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 border-gray-200"
              />
            </div>

            <div className="flex justify-between items-center">
              <button onClick={handleSkip} className="text-sm text-gray-600 underline">Skip for now</button>
              <button onClick={goNext} className="inline-flex items-center rounded-md bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-black">Next</button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="space-y-4">
            <h2 className="text-lg font-medium text-gray-800">Preferences</h2>

            <div>
              <label htmlFor="timezone" className="text-sm text-gray-700">Timezone</label>
              <select
                id="timezone"
                value={timezone}
                onChange={(e) => { setTimezone(e.target.value); clearIf(setTimezoneError, timezoneError); }}
                className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${timezoneError ? "border-red-400" : "border-gray-200"}`}
                aria-invalid={!!timezoneError}
              >
                <option value="">Select timezone</option>
                <option value="UTC">UTC</option>
                <option value="Europe/London">Europe/London</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Africa/Lagos">Africa/Lagos</option>
              </select>
              {timezoneError && <p role="alert" className="text-xs text-red-600 mt-1">{timezoneError}</p>}
            </div>

            <div className="flex items-center gap-2">
              <input id="newsletter" type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} className="w-4 h-4" />
              <label htmlFor="newsletter" className="text-sm text-gray-700">Receive occasional product updates</label>
            </div>

            {formError && <p className="text-sm text-red-600">{formError}</p>}

            <div className="flex justify-between">
              <button onClick={goBack} className="inline-flex items-center rounded-md border border-gray-300 text-gray-700 px-4 py-2 text-sm">Back</button>
              <div className="flex gap-2">
                <button onClick={handleSkip} className="inline-flex items-center rounded-md border border-gray-300 text-gray-700 px-4 py-2 text-sm">Skip</button>
                <button onClick={handleFinish} disabled={submitting} className="inline-flex items-center rounded-md bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black disabled:opacity-60">
                  {submitting ? "Saving..." : "Finish"}
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
