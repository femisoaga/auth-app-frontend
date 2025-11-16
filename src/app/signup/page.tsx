"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isEmail, isRequired, minLength, match } from "@/lib/validators";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");

  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [acceptTos, setAcceptTos] = useState(false);
  const [tosError, setTosError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const clearIf = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    if (value) setter("");
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setFormError("");

    const eFirst = isRequired(firstName);
    const eLast = isRequired(lastName);
    const eEmail = isRequired(email) || isEmail(email);
    const ePassword = isRequired(password) || minLength(password, 6);
    const eConfirm = isRequired(confirmPassword) || match(password, confirmPassword);
    const eTos = acceptTos ? "" : "You must accept the terms";

    setFirstNameError(eFirst);
    setLastNameError(eLast);
    setEmailError(eEmail);
    setPasswordError(ePassword);
    setConfirmPasswordError(eConfirm);
    setTosError(eTos);

    if (eFirst || eLast || eEmail || ePassword || eConfirm || eTos) return;

    setSubmitting(true);
    try {
      await signup({ firstName, lastName, email, password });
      router.push("/onboarding");
    } catch (err: any) {
      setFormError(err?.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/90 border border-gray-200 shadow-sm rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Create account</h1>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="firstName" className="text-sm text-gray-700">First name</label>
            <input
              id="firstName"
              value={firstName}
              onChange={(e) => { setFirstName(e.target.value); clearIf(setFirstNameError, firstNameError); }}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${firstNameError ? "border-red-400" : "border-gray-200"}`}
              aria-invalid={!!firstNameError}
              autoComplete="given-name"
            />
            {firstNameError && <p role="alert" className="text-xs text-red-600 mt-1">{firstNameError}</p>}
          </div>

          <div>
            <label htmlFor="lastName" className="text-sm text-gray-700">Last name</label>
            <input
              id="lastName"
              value={lastName}
              onChange={(e) => { setLastName(e.target.value); clearIf(setLastNameError, lastNameError); }}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 ${lastNameError ? "border-red-400" : "border-gray-200"}`}
              aria-invalid={!!lastNameError}
              autoComplete="family-name"
            />
            {lastNameError && <p role="alert" className="text-xs text-red-600 mt-1">{lastNameError}</p>}
          </div>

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
              autoComplete="new-password"
            />
            {passwordError && <p role="alert" className="text-xs text-red-600 mt-1">{passwordError}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="text-sm text-gray-700">Confirm password</label>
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

          <div className="flex items-start gap-2">
            <input
              id="tos"
              type="checkbox"
              checked={acceptTos}
              onChange={(e) => { setAcceptTos(e.target.checked); if (tosError && e.target.checked) setTosError(""); }}
              className="mt-1 w-4 h-4 text-black rounded border-gray-300"
            />
            <label htmlFor="tos" className="text-sm text-gray-700">I accept the terms</label>
          </div>
          {tosError && <p role="alert" className="text-xs text-red-600">{tosError}</p>}

          {formError && <div className="text-sm text-red-600">{formError}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 inline-flex items-center justify-center rounded-md bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-black disabled:opacity-60"
          >
            {submitting ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/login")}
            className="text-sm text-gray-900 underline"
          >
            Log in
          </button>
        </p>
      </div>
    </main>
  );
}
