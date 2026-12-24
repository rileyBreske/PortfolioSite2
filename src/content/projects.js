import edaReport from "../assets/Exploratory Data Analysis_ Airline Delays.pdf";
import forestReport from "../assets/Political Party Classification Using Random Forest.pdf";

/**
 * Every project on the site, in display order within its tier.
 *
 * tier: "flagship" (large, own case study), "secondary" (list row) or
 *       "archive" (compact table, academic work).
 * media: image names from src/assets/img (see content/media.js). An empty
 *        list means the project is shown as a text-only composition.
 *
 * Only state numbers that are verifiable. Pool Shark’s scale comes from the
 * owner’s own figures; nothing here is an adoption metric.
 */
export const poolShark = {
  slug: "pool-shark",
  tier: "flagship",
  title: "Pool Shark",
  second: "Shark",
  kind: "Field operations app",
  status: "In production",
  years: "2026",
  timeline: "November 2026 – present",
  role: "Design, development and deployment",
  summary:
    "An operations app for a pool service company in Florida. The owner and four technicians use it for hours, routes, service reports and repairs across about 300 pools.",
  story:
    "I was a technician there, so I knew the problem firsthand. I designed and built the app, deployed it, and I still maintain it.",
  stack: ["Next.js", "TypeScript", "Cloudflare Workers", "D1", "Drizzle ORM", "Better Auth", "Resend"],
  facts: [
    { label: "Pools", value: "~300" },
    { label: "Crew", value: "5" },
  ],
  caseStudy: "/work/pool-shark/",
  disclosure: "Private internal app. Screenshots use demo data.",
  media: [
    { name: "poolshark-clock", caption: "Time clock", alt: "Pool Shark home for a technician: a running shift timer, Clock Out button and the week's hours" },
    { name: "poolshark-route", caption: "Today’s route", alt: "Today's route with four stops in order, one with an alert and one needing a service report" },
    { name: "poolshark-pool", caption: "Pool details", alt: "A pool's page with an important alert, Open in Maps, the filter date, notes and a flagged repair" },
    { name: "poolshark-overview", caption: "Owner overview", alt: "The owner's overview: who is working now, and open repairs by pool" },
    { name: "poolshark-editor", caption: "Route editor", alt: "The route editor for a Tuesday and Friday route: technician, upcoming days and ordered stops" },
  ],
  reportScreen: { name: "poolshark-report", caption: "Service report", alt: "The service report form: chlorine, pH, filter cleaned and interventions" },
};

export const rosterBoss = {
  slug: "rosterboss",
  tier: "flagship",
  title: "RosterBoss",
  second: "Boss",
  kind: "Guild planning app",
  status: "Live",
  years: "2026",
  timeline: "Late 2026 – present",
  role: "Product design and full-stack development",
  team: "A collaboration with a pilot guild and a second contributor.",
  summary:
    "A planning tool for online gaming guilds. It syncs the roster from the game, lets officers build lineups by drag and drop, tracks who’s away and posts the final roster to Discord.",
  stack: ["Next.js 16", "React", "TypeScript", "PostgreSQL", "Drizzle ORM", "Render", "GitHub Actions"],
  live: "https://rosterboss.io",
  caseStudy: "/work/rosterboss/",
  disclosure: "Screenshots use a demo guild with invented players.",
  media: {
    desktop: { name: "rosterboss-planner", caption: "Raid planner", alt: "The RosterBoss raid planner: buff and debuff coverage on the left, eight groups of five in the middle, and the character list on the right" },
    phone: { name: "rosterboss-planner-phone", caption: "Planner on a phone", alt: "The raid planner's phone layout, with groups in two columns and Buffs, Players and Publish along the bottom" },
  },
  screens: {
    buffs: { name: "rosterboss-buffs-phone", caption: "Coverage sheet", alt: "The phone planner's buffs and utilities sheet, with covered buffs ticked and missing ones crossed out" },
    guild: { name: "rosterboss-guild-phone", caption: "Needs attention", alt: "The guild overview on a phone, listing a late player and a draft raid under Needs attention" },
  },
  features: [
    { name: "Roster sync", text: "Characters come from the in-game roster, synced daily. Nothing is created by hand." },
    { name: "Lineups", text: "Groups of five for 10, 20 and 40-player raids, built by drag and drop, with a bench." },
    { name: "Coverage", text: "Buff and debuff coverage, recalculated whenever the lineup changes." },
    { name: "Conflicts", text: "Double bookings and lockouts block a move. Balance problems show as warnings." },
    { name: "Availability", text: "Members report absences and their usual schedule on the site or in Discord." },
    { name: "Publishing", text: "Final rosters go to the site and Discord, notifying only the players in that raid." },
    { name: "Access", text: "The guild leader is verified in the game. Officers and members get access by role." },
  ],
};

export const secondary = [
  {
    slug: "profilerv2",
    title: "ProfilerV2",
    kind: "Athlete readiness dashboard",
    years: "2024",
    summary: "Olympic weightlifters log how ready they feel each day and look back over past entries. The public version is a demo with sample data.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    link: "https://profilerv2.vercel.app/",
    image: { name: "profilerv2", alt: "ProfilerV2 landing page: Simplify Athlete Readiness" },
  },
  {
    slug: "rosterrecap",
    title: "RosterRecap",
    kind: "Fantasy sports platform",
    years: "2025",
    summary: "One dashboard for several fantasy football leagues. The public version is a demo with sample data.",
    stack: ["Next.js", "Supabase", "Vercel Cron"],
    link: "https://rosterrecap.com",
    image: { name: "rosterrecap", alt: "RosterRecap dashboard with leagues and the week’s games" },
  },
  {
    slug: "mash-elite",
    title: "Mash Elite",
    kind: "E-commerce redesign",
    years: "2023–24",
    summary: "A redesign of a strength coaching company’s online store: storefront, product pages and checkout.",
    stack: ["WordPress", "WooCommerce", "AWS S3"],
    image: { name: "mash-elite", alt: "Mash Elite Performance storefront" },
  },
];

export const archive = [
  {
    slug: "airline-eda",
    title: "Airline delays",
    kind: "Exploratory data analysis",
    years: "2023",
    method: "R · ggplot2 · Regression",
    summary: "Across the days of the week, flight volume tracked average delay closely. Airline size didn’t.",
    report: edaReport,
  },
  {
    slug: "party-classifier",
    title: "Party classification",
    kind: "Machine learning",
    years: "2023",
    method: "R · Random forest · Cross-validation",
    summary: "Predicting party affiliation from survey data with stepwise feature selection and a random forest.",
    report: forestReport,
  },
];

export const flagships = [poolShark, rosterBoss];
