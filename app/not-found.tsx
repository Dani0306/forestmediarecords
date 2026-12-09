import type { Metadata } from "next";
import NotFoundPage from "@/components/NotFoundPage";

/** The site's 404 ("Pista no encontrada"): Next answers it with status 404 and noindex. */
export const metadata: Metadata = {
  title: "Pista no encontrada — Forest Media Récords",
};

export default function NotFound() {
  return <NotFoundPage />;
}
