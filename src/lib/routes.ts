/**
 * Route constants for navigation throughout the website.
 * Defines all page routes including home, services, about, contact, and individual service pages.
 */
export const ROUTE_PATHS = {
  HOME: "/",
  SERVICES: "/tjanster",
  SERVICE_DETAIL: (slug: string) => `/tjanster/${slug}`,
  ELJOUR: "/eljour",
  ABOUT: "/om-oss",
  CONTACT: "/kontakt",
  PRIVACY: "/integritetspolicy",
  TERMS: "/villkor",
} as const;

export type RoutePath = typeof ROUTE_PATHS[keyof typeof ROUTE_PATHS];