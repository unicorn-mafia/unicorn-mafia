import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Brand Guidelines",
  description:
    "Download the Unicorn Mafia logo, copy the brand colours and fonts, and read the rules for using the brand and linking to unicornmafia.dev.",
  path: "/brand",
  keywords: ["Unicorn Mafia logo", "Unicorn Mafia brand"],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
