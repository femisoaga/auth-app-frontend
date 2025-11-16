export const isRequired = (v: string): string => (v && v.trim() ? "" : "This field is required");

export const isEmail = (v: string): string =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address";

export const minLength = (v: string, n = 6): string =>
  v.length >= n ? "" : `Must be at least ${n} characters`;

export const match = (a: string, b: string): string => (a === b ? "" : "Values do not match");
