"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isRequired, minLength, match } from "@/lib/validators";

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params?.get("token") ?? "";

  const { resetPassword } = useAuth();

  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setFormError("Reset token missing. Request a new reset from the forgot password page.");
    } else {
      setFormError("");
    }
  }, [token]);

  const clearIf = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    if (value) setter("");
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setFormError("");

    if (!token) {
      setFormError("Missing token");
      return;
    }

    const eNew = isRequired(newPassword) || minLength(newPassword, 6);
    const eConfirm = isRequired(confirmPassword) || match(newPassword, confirmPassword);

    setNewPasswordError(eNew);
    setConfirmPasswordError(eConfirm);

    if (eNew || eConfirm) return;

    setSubmitting(true);
    try {
      await resetPassword(token, newPassword);
      setSuccess(true);
      setTimeout(() => router.push("/login"), 1200);
    } catch (err: any) {
      setFormError(err?.message || "Failed to reset password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/90 border border-gray-200 shadow-sm rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Reset password</h1>
        <p className="text-sm text-gray-600 mb-4">Set a new password for your account.</p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="newPassword" className="text-sm text-gray-700">New password</label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => { setNewPassword(e.target.value); clearIf(setNewPasswordError, newPasswordError); }}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${newPasswordError ? "border-red-400" : "border-gray-200"}`}
              aria-invalid={!!newPasswordError}
              autoComplete="new-password"
            />
            {newPasswordError && <p role="alert" className="text-xs text-red-600 mt-1">{newPasswordError}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="text-sm text-gray-700">Confirm new password</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); clearIf(setConfirmPasswordError, confirmPasswordError); }}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${confirmPasswordError ? "border-red-400" : "border-gray-200"}`}
              aria-invalid={!!confirmPasswordError}
              autoComplete="new-password"
            />
            {confirmPasswordError && <p role="alert" className="text-xs text-red-600 mt-1">{confirmPasswordError}</p>}
          </div>

          {formError && <p className="text-sm text-red-600">{formError}</p>}
          {success && <p className="text-sm text-green-600">Password updated — redirecting to login...</p>}

          <div className="flex justify-between items-center">
            <button type="button" onClick={() => router.push("/forgot-password")} className="text-sm text-gray-600 underline">Request new token</button>
            <button type="submit" disabled={submitting || success} className="inline-flex items-center rounded-md bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black disabled:opacity-60">
              {submitting ? "Saving..." : "Set new password"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
