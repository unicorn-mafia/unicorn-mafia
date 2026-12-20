import Link from "next/link";
import { STARTUP_EVENTS, LAST_CHECKED } from "../_data/startup-events";
import { EventsExplorer } from "../_components/startup-events/events-explorer";
import { EVENTS_PATH, countryName } from "../_lib/startup-events";
import { SITE_URL, jsonLd } from "../_lib/seo";

// Google requires a start date on Event markup, so estimated events stay out.
const eventsLd = jsonLd({
  "@type": "ItemList",
  name: "Startup events in Europe and the US",
  url: `${SITE_URL}${EVENTS_PATH}`,
  itemListElement: STARTUP_EVENTS.filter((e) => e.status === "confirmed").map(
    (e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Event",
        name: e.name,
        description: e.description,
        startDate: e.start,
        endDate: e.end,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        url: e.url,
        location: {
          "@type": "Place",
          name: e.city,
          address: {
            "@type": "PostalAddress",
            addressLocality: e.city,
            addressCountry: e.country,
          },
        },
        organizer: { "@type": "Organization", name: e.name, url: e.url },
      },
    }),
  ),
});

const FEED_URL = `${SITE_URL}${EVENTS_PATH}/calendar.ics`;

const lastChecked = new Date(`${LAST_CHECKED}T00:00:00Z`).toLocaleDateString(
  "en-GB",
  { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
);

export default function StartupEvents() {
  const confirmed = STARTUP_EVENTS.filter((e) => e.status === "confirmed");
  const cities = new Set(STARTUP_EVENTS.map((e) => e.city));
  const countries = new Set(STARTUP_EVENTS.map((e) => e.country));

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={eventsLd} />
      <section className="py-8 px-6 md:px-12 lg:px-20 border-b border-neutral-300">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-medium font-body text-neutral-900 tracking-wide">
              Startup events: Europe and the US
            </h1>
            <p className="text-xs font-body text-neutral-600 mt-2 max-w-2xl leading-relaxed">
              The big startup and tech conferences across Europe and North
              America, on one calendar. {STARTUP_EVENTS.length} events in{" "}
              {cities.size} cities and {countries.size} countries;{" "}
              {confirmed.length} have confirmed dates. For smaller London
              meetups and hackathons, see{" "}
              <Link href="/e" className="underline hover:text-neutral-900">
                our London events calendar
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1 text-[10px] font-body tracking-wide uppercase shrink-0">
            <details className="group md:text-right">
              <summary className="list-none cursor-pointer border border-neutral-900 px-3 py-1.5 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors">
                subscribe in your calendar
              </summary>
              <div className="mt-2 border border-neutral-300 p-3 normal-case tracking-normal text-[11px] text-neutral-600 text-left max-w-xs leading-relaxed space-y-2">
                <p>
                  <a
                    href={`webcal://${FEED_URL.replace(/^https:\/\//, "")}`}
                    className="underline text-neutral-900"
                  >
                    Apple Calendar or Outlook
                  </a>
                  : opens a subscription that stays up to date.
                </p>
                <p>
                  Google Calendar: Other calendars → + → From URL, then paste:
                </p>
                <code className="block break-all bg-neutral-50 border border-neutral-200 px-2 py-1 select-all">
                  {FEED_URL}
                </code>
                <p>
                  <a
                    href={`${EVENTS_PATH}/calendar.ics`}
                    download
                    className="underline"
                  >
                    Download .ics
                  </a>{" "}
                  for a one-off import that will not update.
                </p>
              </div>
            </details>
            <span className="text-neutral-400">
              confirmed dates only · checked {lastChecked}
            </span>
          </div>
        </div>
      </section>

      <EventsExplorer events={STARTUP_EVENTS} />

      <section className="px-6 md:px-12 lg:px-20 py-6 border-t border-neutral-300 bg-neutral-50">
        <div className="max-w-6xl mx-auto text-xs font-body text-neutral-600 leading-relaxed max-w-2xl">
          <h2 className="text-xs tracking-widest uppercase text-neutral-900 mb-2">
            about this calendar
          </h2>
          <p>
            Unicorn Mafia keeps this list for its own members, who travel to
            these events to meet founders, investors and other builders. Each
            date was checked against the organiser&apos;s website on{" "}
            {lastChecked}. Where an organiser has not yet announced dates, we
            show the month the event usually runs in and mark it TBC. Spotted a
            change or a missing event?{" "}
            <Link href="/#contact" className="underline hover:text-neutral-900">
              Tell us
            </Link>
            .
          </p>
          <p className="mt-2 text-neutral-400">
            Countries covered:{" "}
            {[...countries].map(countryName).sort().join(", ")}.
          </p>
        </div>
      </section>
    </div>
  );
}
