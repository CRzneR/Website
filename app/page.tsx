import type { Metadata } from "next";
import ClientProjects from "@/components/ClientProjects";
import PersonalApps from "@/components/PersonalApps";
import About from "@/components/About";
import ContactList from "@/components/ContactList";
import LogoHero from "@/components/Hero/Logohero";
import Contact from "@/components/Contact";
import Certificates from "@/components/Certificates";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Christoph Renz – Webentwickler aus München",
  absoluteTitle: true,
  description:
    "Webentwickler aus München: moderne Websites, Web-Apps und SEO mit Next.js und React – individuell, schnell und auf deine Ziele abgestimmt. Jetzt Projekt anfragen.",
  path: "/",
});

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-bg">
      <LogoHero />
      <ClientProjects />
      <PersonalApps />
      <About />
      <Certificates />
      <ContactList />
      <Contact />
    </main>
  );
}
