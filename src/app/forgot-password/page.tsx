"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isEmail, isRequired } from "@/lib/validators";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { requestReset } = useAuth();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [token, setToken] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const clearIf = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    if (value) setter("");
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setFormError("");
    const eEmail = isRequired(email) || isEmail(email);
    setEmailError(eEmail);
    if (eEmail) return;

    setSubmitting(true);
    try {
      // requestReset should return a token (simulation)
      const t = await requestReset(email);
      setToken(t);
    } catch (err: any) {
      setFormError(err?.message || "Failed to request password reset");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/90 border border-gray-200 shadow-sm rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Forgot password</h1>
        <p className="text-sm text-gray-600 mb-4">Enter your account email. We'll show a reset token for simulation.</p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-sm text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); clearIf(setEmailError, emailError); }}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${emailError ? "border-red-400" : "border-gray-200"}`}
              aria-invalid={!!emailError}
              autoComplete="email"
            />
            {emailError && <p role="alert" className="text-xs text-red-600 mt-1">{emailError}</p>}
          </div>

          {formError && <p className="text-sm text-red-600">{formError}</p>}

          <div className="flex justify-between items-center">
            <button type="button" onClick={() => router.push("/login")} className="text-sm text-gray-600 underline">Back to login</button>
            <button type="submit" disabled={submitting} className="inline-flex items-center rounded-md bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black disabled:opacity-60">
              {submitting ? "Requesting..." : "Request reset"}
            </button>
          </div>
        </form>

        {token && (
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-md">
            <p className="text-sm text-gray-700 mb-2">Reset token (simulation):</p>
            <pre className="text-xs text-gray-900 break-words">{token}</pre>
            <div className="mt-3 flex gap-2">
              <button onClick={() => router.push(`/reset-password?token=${encodeURIComponent(token)}`)} className="inline-flex items-center rounded-md bg-gray-900 text-white px-3 py-2 text-sm hover:bg-black">
                Use token to reset
              </button>
              <button onClick={() => setToken(null)} className="inline-flex items-center rounded-md border border-gray-300 text-gray-700 px-3 py-2 text-sm">Dismiss</button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
