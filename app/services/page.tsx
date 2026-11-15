import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServiceHero";
import ServicesList from "@/components/services/ServiceList";
import Prozess from "@/components/services/Prozess";
import ServicesCta from "@/components/services/ServiceCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Webdesign, Webentwicklung & SEO in München",
  description:
    "Webdesign, Webentwicklung, individuelle Web-Apps und SEO aus München – von der Idee über das Konzept bis zum Launch. Transparent und auf Augenhöhe.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <main className="bg-[#151515]">
      <ServicesHero />
      <ServicesList />
      <Prozess />
      <ServicesCta />
    </main>
  );
}
