import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Journey } from "@/components/sections/Journey";
import { Features } from "@/components/sections/Features";
import { Audience } from "@/components/sections/Audience";
import { Playbook } from "@/components/sections/Playbook";
import { Story } from "@/components/sections/Story";
import { MissionVision } from "@/components/sections/MissionVision";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-surface text-on-surface dark:bg-surface dark:text-inverse-on-surface overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Journey />
        <Features />
        <Audience />
        <Playbook />
        <Story />
        <MissionVision />
        <Team />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}