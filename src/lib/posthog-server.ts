import { PostHog } from "posthog-node";

let posthogClient: PostHog | null = null;

// PostHog's constructor throws without a key, which would fail a contact form
// submission after the lead had already been sent.
export function getPostHogClient(): PostHog | null {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return null;
  if (!posthogClient) {
    posthogClient = new PostHog(key, {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      flushAt: 1,
      flushInterval: 0,
    });
  }
  return posthogClient;
}
