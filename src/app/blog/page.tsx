import type { Metadata } from "next";
import { Blog } from "@/views/Blog";

export const metadata: Metadata = {
  title: "Insights & Archives",
};

export default function BlogPage() {
  return <Blog />;
}
