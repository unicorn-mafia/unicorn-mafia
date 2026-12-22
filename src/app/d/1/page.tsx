"use client";

import { useEffect, useState } from "react";
import PageHeader from "../../_components/page/page-header";

declare global {
  interface Window {
    twttr?: {
      widgets: {
        createTweet: (
          tweetId: string,
          container: HTMLElement,
          options?: Record<string, string>,
        ) => Promise<HTMLElement | undefined>;
      };
    };
  }
}

export default function Chapter1() {
  const demos = [
    {
      name: "Peter",
      x: "steipete",
      project: "openclaw",
      tweetId: "2015154809263853680",
    },
    {
      name: "Lewis",
      x: "lewis_b_metcalf",
      project: "ampcode",
      tweetId: "2016246283720159606",
    },
    {
      name: "Louis",
      x: "tokengobbler",
      project: "review.fast",
      tweetId: "2015538386895765806",
    },
    {
      name: "Matt",
      x: "mattzcarey",
      project: "model context problem (MCP)",
      tweetId: "2015916242226344444",
    },
    {
      name: "Charlie",
      x: "charlielidbury",
      project: "agentica",
      tweetId: "2016636969795584220",
    },
    {
      name: "Ben",
      x: "benclarkeio",
      project: "a2anet",
      tweetId: "2017021908529614880",
    },
  ];

  const [failedEmbeds, setFailedEmbeds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;

    script.onload = () => {
      if (!window.twttr?.widgets) return;

      demos.forEach((demo) => {
        if (!demo.tweetId) return;
        const container = document.getElementById(`tweet-${demo.tweetId}`);
        if (!container) return;
        window
          .twttr!.widgets.createTweet(demo.tweetId, container)
          .catch(() => {});
      });

      // Twitter renders a tiny ~76px iframe for "Not found" errors
      // vs 400px+ for successful embeds. Check after embeds have loaded.
      setTimeout(() => {
        const failed = new Set<string>();
        demos.forEach((demo) => {
          if (!demo.tweetId) return;
          const container = document.getElementById(`tweet-${demo.tweetId}`);
          if (!container) return;
          const wrapper = container.querySelector(".twitter-tweet-rendered");
          if (!wrapper || (wrapper as HTMLElement).offsetHeight < 100) {
            if (wrapper) wrapper.remove();
            failed.add(demo.tweetId);
          }
        });
        if (failed.size > 0) setFailedEmbeds(failed);
      }, 5000);
    };

    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Chapter 1">
        <p>Demo night in King&apos;s Cross, January 2025.</p>
      </PageHeader>

      <section
        aria-label="Demos"
        className="grid items-start gap-2 md:grid-cols-2 md:gap-4 wide:grid-cols-3"
      >
        {demos.map((demo) => (
          <article
            key={demo.name}
            className="grid gap-6 rounded-tile bg-fog p-4"
          >
            <div className="grid gap-4 p-2">
              <h2 className="bit-m">
                <a
                  href={`https://x.com/${demo.x}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black"
                >
                  {demo.name}
                </a>
              </h2>
              <p className="text-[17px] leading-6">{demo.project}</p>
            </div>
            {/* X adds its own margin around the embed */}
            <div
              id={`tweet-${demo.tweetId}`}
              className="min-w-0 [&_.twitter-tweet]:!my-0"
            />
            {failedEmbeds.has(demo.tweetId) && (
              <a
                href={`https://x.com/${demo.x}/status/${demo.tweetId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pill justify-self-start focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black"
              >
                View demo on X
              </a>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
