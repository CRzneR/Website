import type { Metadata } from "next";
import UeberMichHero from "@/components/UeberMich/Uebermichhero";
import Leistungen from "@/components/UeberMich/Leistungen";
import MeinWeg from "@/components/UeberMich/Meinweg";
import SkillsPhilosophie from "@/components/UeberMich/Skillphilosophie";
import Certificates from "@/components/Certificates";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Über mich – Webentwickler aus München",
  description:
    "Christoph Renz, Webentwickler aus München: Werdegang, Zertifikate und Arbeitsweise – modernes Webdesign, saubere Entwicklung mit Next.js und React.",
  path: "/about/",
});

export default function UeberMichPage() {
  return (
    <main className="bg-[#151515]">
      <UeberMichHero />
      <Leistungen />
      <MeinWeg />
      <Certificates />
      <SkillsPhilosophie />
    </main>
  );
}
