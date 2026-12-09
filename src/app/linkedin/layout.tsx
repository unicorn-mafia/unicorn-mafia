import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Add Unicorn Mafia to LinkedIn",
  description:
    "Add Unicorn Mafia to the certifications section of your LinkedIn profile in one click. You can also copy a ready-made post to announce that you joined.",
  path: "/linkedin",
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
