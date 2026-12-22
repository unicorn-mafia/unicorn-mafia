import React from "react";
import { pageMetadata } from "../_lib/seo";

export const metadata = pageMetadata({
  title: "Birthday Photo Booth",
  description: "Photo booth for the Unicorn Mafia birthday party.",
  path: "/birthday",
  noindex: true,
});

const BIRTHDAY_APP_URL =
  process.env.NEXT_PUBLIC_BIRTHDAY_APP_URL ||
  "https://um-birthday-photos.vercel.app";

export default function BirthdayPage() {
  return (
    <div className="h-[calc(100dvh-8rem)] min-h-[480px] px-4 pt-4 md:px-8">
      <iframe
        title="Unicorn Mafia Birthday"
        src={BIRTHDAY_APP_URL}
        className="size-full rounded-tile border-0 bg-black"
        allow="camera *; microphone *; clipboard-write *; fullscreen *"
      />
    </div>
  );
}
