"use client";

import { usePathname } from "next/navigation";


/* ========================================
   HIDDEN ROUTES
======================================== */

const hiddenRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/auth",
  "/dashboard",
];


/* ========================================
   SITE CHROME
======================================== */

export default function SiteChrome({ children }) {

  const pathname = usePathname();

  const isHidden = hiddenRoutes.some(
    (route) =>
      pathname === route ||
      pathname?.startsWith(`${route}/`)
  );

  if (isHidden) {
    return null;
  }

  return <>{children}</>;

}