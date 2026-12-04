import { Hero } from "@/components/sections/Hero";
import { Approach } from "@/components/sections/Approach";
import { Solutions } from "@/components/sections/Solutions";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { Scale } from "@/components/sections/Scale";
import { TechStack } from "@/components/sections/TechStack";
import { Principles } from "@/components/sections/Principles";
import { FounderSection } from "@/components/sections/FounderSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <SelectedWork />
      <Solutions />
      <Process />
      <IndustriesSection />
      <Scale />
      <TechStack />
      <Principles />
      <FounderSection />
      <FinalCTA />
    </>
  );
}
