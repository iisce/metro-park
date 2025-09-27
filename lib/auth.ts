import type { User } from "./types"

export const ROLES = {
  MOTORIST: "motorist",
  AGENT: "agent",
  OFFICER: "officer",
  ADMIN: "admin",
} as const

export type UserRole = (typeof ROLES)[keyof typeof ROLES]

export function hasRole(user: User | null, role: UserRole): boolean {
  return user?.role === role
}

export function hasAnyRole(user: User | null, roles: UserRole[]): boolean {
  return user ? roles.includes(user.role) : false
}

export function canAccessRoute(user: User | null, requiredRoles: UserRole[]): boolean {
  return hasAnyRole(user, requiredRoles)
}

export function getRedirectPath(role: UserRole): string {
  switch (role) {
    case ROLES.MOTORIST:
      return "/motorist"
    case ROLES.AGENT:
      return "/agent"
    case ROLES.OFFICER:
      return "/officer"
    case ROLES.ADMIN:
      return "/admin"
    default:
      return "/login"
  }
}
