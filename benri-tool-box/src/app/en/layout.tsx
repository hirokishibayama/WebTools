import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_DESCRIPTION_EN, SITE_NAME_EN } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME_EN} | Free Online Tools for Japan`,
    template: `%s | ${SITE_NAME_EN}`,
  },
  description: SITE_DESCRIPTION_EN,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME_EN,
    title: SITE_NAME_EN,
    description: SITE_DESCRIPTION_EN,
  },
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <div lang="en">{children}</div>;
}
