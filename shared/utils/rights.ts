import type { User } from "#auth-utils";

export type Roles = User["role"];

export function isPaidExamAllowed(roles: Roles) {
  return roles.includes("süsteemihaldaja");
}

export function isExaminerNameAllowed(roles: Roles) {
  return roles.some((role) => role == "süsteemihaldaja" || role == "haldaja");
}

export function isInstructor(roles: Roles) {
  return roles.includes("instruktor");
}
