"use client";

import { useAuth } from "./AuthContext";

const NOT_PROVIDED = "Not provided";

export function usePartnerProfile() {
  const { user } = useAuth();
  const name = user?.fullName || user?.email || "";
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "?";
  const joined = user?.createAt
    ? new Date(user.createAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : NOT_PROVIDED;

  return {
    name,
    firstName: user?.firstName || name,
    email: user?.email ?? "",
    phone: user?.phoneNumber || NOT_PROVIDED,
    initials,
    joined,
    notProvided: NOT_PROVIDED,
  };
}
