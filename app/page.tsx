import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Approach } from "@/components/sections/Approach";
import { Solutions } from "@/components/sections/Solutions";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Scale } from "@/components/sections/Scale";
import { TechStack } from "@/components/sections/TechStack";
import { Principles } from "@/components/sections/Principles";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CharacterLayer } from "@/components/character/CharacterLayer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Approach />
      <Solutions />
      <Process />
      <SelectedWork />
      <Scale />
      <TechStack />
      <Principles />
      <FinalCTA />
      <CharacterLayer />
    </>
  );
}
