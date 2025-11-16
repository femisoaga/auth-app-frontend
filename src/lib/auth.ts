import { User } from "../types/user";

let USERS: User[] = [];
let RESET_TOKENS: Record<string,string> = {}; // token -> userId

export async function signup(user: Omit<User,"id"> & { id?: string }) {
  const id = "u_" + Date.now().toString();
  const newUser: User = { ...user, id, onboardingComplete: false };
  USERS.push(newUser);
  await new Promise(r => setTimeout(r, 200));
  return newUser;
}

export async function login(email: string, password: string) {
  await new Promise(r => setTimeout(r, 150));
  const u = USERS.find(x => x.email === email && x.password === password);
  if (!u) throw new Error("Invalid credentials");
  return u;
}

export async function requestReset(email: string) {
  const u = USERS.find(x => x.email === email);
  await new Promise(r => setTimeout(r, 100));
  if (!u) throw new Error("No user with that email");
  const token = "t_" + Date.now().toString();
  RESET_TOKENS[token] = u.id;
  return token;
}

export async function resetPassword(token: string, newPassword: string) {
  const userId = RESET_TOKENS[token];
  if (!userId) throw new Error("Invalid token");
  const user = USERS.find(u => u.id === userId);
  if (!user) throw new Error("User not found");
  user.password = newPassword;
  delete RESET_TOKENS[token];
  return true;
}

export function getUsersForDebug() { return USERS; }
