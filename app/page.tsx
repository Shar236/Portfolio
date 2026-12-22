import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Designs } from "@/components/Designs";
import { ComponentsShowcase } from "@/components/ComponentsShowcase";
import { GitHubContributions } from "@/components/GitHubContributions";
import { Stack } from "@/components/Stack";
import { ResumePreview } from "@/components/ResumePreview";
import { Experience } from "@/components/Experience";
import { DiagonalHatch } from "@/components/DiagonalHatch";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DiagonalHatch />
      <About />
      <DiagonalHatch />
      <Projects />
      <DiagonalHatch />
      <Designs />
      <DiagonalHatch />
      <ComponentsShowcase />
      <DiagonalHatch />
      <GitHubContributions />
      <DiagonalHatch />
      <Stack />
      <DiagonalHatch />
      <ResumePreview />
      <DiagonalHatch />
      <Experience />
      <DiagonalHatch />
    </>
  );
}
