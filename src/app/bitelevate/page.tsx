import type { Metadata } from "next";
import { BiteElevate } from "@/views/BiteElevate";

export const metadata: Metadata = {
  title: "BitElevate · Remote Software Internship",
};

export default function BiteElevatePage() {
  return <BiteElevate />;
}
