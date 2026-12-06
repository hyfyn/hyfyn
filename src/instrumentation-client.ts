import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// Analytics only runs in production builds with a key configured, so local
// dev sessions never pollute the data.
if (key && process.env.NODE_ENV === "production") {
  posthog.init(key, {
    // Same-origin path that vercel.json rewrites to PostHog, so ad blockers
    // that block posthog.com don't drop events.
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    // Pinned snapshot of SDK defaults; includes automatic $pageview /
    // $pageleave on client-side (history API) navigations.
    defaults: "2026-08-30",
    person_profiles: "identified_only",
  });

  trackApplicationVisit();
}

/**
 * Links sent with job applications look like `https://hyfyn.com/?ref=acme`.
 * The ref is attached to every later event from this browser (super property),
 * recorded once on the person, and captured as an `application_visit` event.
 * It is then stripped from the address bar so a forwarded link carries no tag.
 */
function trackApplicationVisit() {
  const url = new URL(window.location.href);
  const ref = url.searchParams.get("ref")?.trim().toLowerCase().slice(0, 64);
  if (!ref) return;

  posthog.register({ application: ref });
  posthog.capture("application_visit", {
    application: ref,
    $set_once: { first_application: ref },
  });

  url.searchParams.delete("ref");
  window.history.replaceState(window.history.state, "", url);
}
