import type { Metadata } from "next";
import { Paths } from "@/views/BiteElevate";

export const metadata: Metadata = {
  title: "BitElevate Learning Paths",
};

export default function BiteElevatePathsPage() {
  return <Paths />;
}
