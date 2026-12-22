import type { Metadata } from "next";
import { ComponentsPlayground } from "@/components/ComponentsPlayground";

export const metadata: Metadata = {
  title: "Components — Sharvan Kumar",
  description:
    "Reusable interactive React and Tailwind CSS UI primitives built by Sharvan Kumar.",
};

export default function ComponentsPage() {
  return <ComponentsPlayground />;
}
