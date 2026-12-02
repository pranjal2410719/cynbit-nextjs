import type { Metadata } from "next";
import { Verify } from "@/views/BiteElevate";

export const metadata: Metadata = {
  title: "Verify a Credential",
};

export default function VerifyPage() {
  return <Verify />;
}
