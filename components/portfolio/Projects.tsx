export type Category = "Websites" | "Web Apps" | "SEO" | "Branding";

export type Project = {
  title: string;
  type: "Website" | "Web App";
  year: number;
  description: string;
  tags: string[];
  categories: Category[];
  image: string;
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Celeste HomeDesign",
    type: "Website",
    year: 2025,
    description:
      "Moderne Website mit individuellem CMS, das dem Kunden ermöglicht, Produkte und Inhalte selbstständig zu verwalten und aktuell zu halten.",
    tags: ["Webdesign", "Entwicklung", "SEO", "Branding"],
    categories: ["Websites", "SEO", "Branding"],
    image: "/projects/celestehomedesign.webp",
    href: "https://celestehomedesign.de",
  },
  {
    title: "Bilanzbalance",
    type: "Web App",
    year: 2026,
    description:
      "Persönliches Haushaltsbuch mit intuitiver Benutzeroberfläche und leistungsstarker Datenanalyse.",
    tags: ["Web App", "UX/UI", "Entwicklung", "Finanzen"],
    categories: ["Web Apps"],
    image: "/projects/bilanzbalance-app.webp",
    href: "https://bilanzbalance.de/pages/login.html",
  },
  {
    title: "Musenklang",
    type: "Website",
    year: 2026,
    description:
      "Professionelle Webseite für eine freie Traurednerin mit Fokus auf ansprechendes Design, Benutzerfreundlichkeit und Suchmaschinenoptimierung.",
    tags: ["Webdesign", "Entwicklung", "SEO"],
    categories: ["Websites", "SEO"],
    image: "/projects/musenklang.webp",
  },
  {
    title: "BeerPong Sportstec",
    type: "Web App",
    year: 2026,
    description:
      "Zentrale Plattform für BeerPong mit integrierter Turnierverwaltung und persönlicher Statistik-App. Spieler können Turniere organisieren, eigene Leistungen tracken, ihre Entwicklung verfolgen und die Statistiken anderer Spieler einsehen.",
    tags: ["Web App", "Entwicklung", "Community", "UX/UI"],
    categories: ["Web Apps"],
    image: "/projects/beerpong-app.webp",
    href: "https://www.beerpongsportstec.de",
  },
];

export const FILTERS: ("Alle Projekte" | Category)[] = [
  "Alle Projekte",
  "Websites",
  "Web Apps",
  "SEO",
  "Branding",
];
