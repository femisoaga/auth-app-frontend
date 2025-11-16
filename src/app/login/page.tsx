"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isEmail, isRequired } from "@/lib/validators";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const clearIf = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    if (value) setter("");
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setFormError("");

    const eEmail = isRequired(email) || isEmail(email);
    const ePassword = isRequired(password);

    setEmailError(eEmail);
    setPasswordError(ePassword);

    if (eEmail || ePassword) return;

    setSubmitting(true);
    try {
      await login(email, password);
      router.push("/");
    } catch (err: any) {
      setFormError(err?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/90 border border-gray-200 shadow-sm rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Welcome back</h1>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

          <div>
            <label htmlFor="password" className="text-sm text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); clearIf(setPasswordError, passwordError); }}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${passwordError ? "border-red-400" : "border-gray-200"}`}
              aria-invalid={!!passwordError}
              autoComplete="current-password"
            />
            {passwordError && <p role="alert" className="text-xs text-red-600 mt-1">{passwordError}</p>}
          </div>

          {formError && <div className="text-sm text-red-600">{formError}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 inline-flex items-center justify-center rounded-md bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-black disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4 flex justify-between text-sm text-gray-600">
          <button onClick={() => router.push("/signup")} className="underline text-gray-900">Create account</button>
          <button onClick={() => router.push("/forgot-password")} className="underline">Forgot password?</button>
        </div>
      </div>
    </main>
  );
}
