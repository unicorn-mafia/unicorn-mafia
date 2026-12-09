import { ReactNode } from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Hacker Sprite Generator",
  description:
    "Upload a photo and get a cyberpunk pixel-art sprite in 4 steps. You can then share it with a ready-made post for the To The Americas hackathon.",
  path: "/spritegen",
  keywords: ["pixel art sprite generator", "hackathon sprite"],
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
