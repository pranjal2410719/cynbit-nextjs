import type { Metadata } from "next";
import { NotFound } from "@/views/SiteExtras";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFoundPage() {
  return <NotFound />;
}
