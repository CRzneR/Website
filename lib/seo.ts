import type { Metadata } from "next";

/*
  Zentrale SEO-Helfer für alle Unterseiten.
  Jede Seite bekommt damit:
  - einen eigenen Titel (das Template "| Christoph Renz" hängt layout.tsx an)
  - eine eigene Beschreibung
  - einen Canonical auf sich selbst (nicht auf die Startseite)
  - passende Open-Graph-/Twitter-Daten für Link-Vorschauen

  Wichtig: openGraph in einer page.tsx ersetzt den Block aus layout.tsx komplett –
  deshalb wird das Vorschaubild hier jedes Mal mitgegeben.
*/

export const SITE_URL = "https://www.christophrenz.de";
export const SITE_NAME = "Christoph Renz";

const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} – Webentwickler aus München`,
  type: "image/jpeg",
};

type PageSeo = {
  /** Seitentitel ohne " | Christoph Renz" (wird automatisch ergänzt) */
  title: string;
  /** 120–160 Zeichen, mit Hauptbegriff und klarer Aussage */
  description: string;
  /** Pfad mit Schrägstrich am Ende, passend zu trailingSlash: true – z. B. "/about/" */
  path: string;
  /** true = Titel wird ohne Template verwendet (für die Startseite) */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, absoluteTitle = false }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: "de_DE",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
