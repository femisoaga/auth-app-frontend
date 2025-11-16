"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "@/types/user";
import * as authLib from "@/lib/auth"; 

type AuthContextValue = {
  currentUser: User | null;
  signup: (u: Omit<User, "id" | "onboardingComplete">) => Promise<User>;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => Promise<User | null>;
  requestReset: (email: string) => Promise<string>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      if (typeof window === "undefined") return null;
      const raw = localStorage.getItem("auth_user");
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (currentUser) localStorage.setItem("auth_user", JSON.stringify(currentUser));
      else localStorage.removeItem("auth_user");
    } catch {
    }
  }, [currentUser]);

  async function signup(u: Omit<User, "id" | "onboardingComplete">) {
    const created = await authLib.signup({ ...u });
    setCurrentUser(created);
    return created;
  }

  async function login(email: string, password: string) {
    const user = await authLib.login(email, password);
    setCurrentUser(user);
    return user;
  }

  function logout() {
    setCurrentUser(null);
  }

  async function updateUser(patch: Partial<User>) {
    if (!currentUser) return null;
    const updated: User = { ...currentUser, ...patch };
    setCurrentUser(updated);

    if (typeof (authLib as any).applyUpdateToStorage === "function") {
      try {
        await (authLib as any).applyUpdateToStorage(updated);
      } catch {
      }
    }

    return updated;
  }

  async function requestReset(email: string) {
    const token = await authLib.requestReset(email);
    return token;
  }

  async function resetPassword(token: string, newPassword: string) {
    await authLib.resetPassword(token, newPassword);

    if ((authLib as any).getUserByToken) {
      try {
        const maybeUser: User | null = await (authLib as any).getUserByToken(token);
        if (maybeUser && currentUser && maybeUser.id === currentUser.id) {
          setCurrentUser(maybeUser);
        }
      } catch {
      }
    }
  }

  const value: AuthContextValue = {
    currentUser,
    signup,
    login,
    logout,
    updateUser,
    requestReset,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
