import { notFound } from "next/navigation";

export const metadata = { title: "Page not found · Zeynep Dündar" };

/**
 * Sends every unknown URL to app/(main)/not-found.tsx, so the 404 is drawn
 * inside the main layout (masthead, flowers, footer). Real routes win over
 * this catch-all.
 */
export default function Missing() {
  notFound();
}
