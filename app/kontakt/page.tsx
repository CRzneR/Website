import type { Metadata } from "next";
import KontaktHero from "@/components/Kontakt/KontaktHero";
import KontaktFormular from "@/components/Kontakt/KontaktFormular";
import KontaktStandort from "@/components/Kontakt/KontaktStandort";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kontakt – Website-Projekt anfragen",
  description:
    "Du planst eine Website, Web-App oder willst besser bei Google gefunden werden? Schreib mir – Christoph Renz, Webentwickler aus München.",
  path: "/kontakt/",
});

export default function KontaktPage() {
  return (
    <main className="bg-[#151515]">
      <KontaktHero />
      <KontaktFormular />
      <KontaktStandort />
    </main>
  );
}
