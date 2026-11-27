export function inr(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 1)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)} L`;
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function roleLabel(role: string) {
  if (role === "pitcher") return "Pitcher";
  if (role === "investor") return "Investor";
  if (role === "business") return "Business Owner";
  return "Admin";
}

export const STAGES = ["Idea", "Prototype", "MVP", "Pilot", "Revenue"];
export const STATES = [
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "Gujarat",
  "Delhi",
  "Rajasthan",
  "Kerala",
  "West Bengal",
  "Uttar Pradesh",
  "Haryana",
  "Punjab",
  "Madhya Pradesh",
];
