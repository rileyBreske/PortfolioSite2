import { poolShark, rosterBoss } from "../../content/projects";
import CaseHeader from "../../components/case/CaseHeader";
import CaseSection from "../../components/case/CaseSection";
import { Lead, Points, Prose } from "../../components/case/Prose";
import Decisions from "../../components/case/Decisions";
import ArchDiagram from "../../components/case/ArchDiagram";
import NextProject from "../../components/case/NextProject";
import PhoneRow from "../../components/work/PhoneRow";
import styles from "./PoolShark.module.css";

const screen = Object.fromEntries(poolShark.media.map((m) => [m.name, m]));
const allScreens = [...poolShark.media.slice(0, 3), poolShark.reportScreen, ...poolShark.media.slice(3)];

const meta = [
  { label: "Role", value: poolShark.role },
  { label: "Timeline", value: poolShark.timeline },
  { label: "Status", value: poolShark.status },
  { label: "Scale", value: "~300 pools · 5 people" },
  { label: "Stack", value: poolShark.stack.join(" · ") },
];

const constraints = [
  { name: "In the field", text: "Phones, outdoors, between stops, often in direct sun and often with weak or no signal." },
  { name: "No IT staff", text: "Five users and nobody to maintain servers. Nothing could need patching or babysitting." },
  {
    name: "Existing habits",
    text: "The weekly timesheet text had a format the owner already used for payroll. The app had to produce exactly that.",
  },
  {
    name: "Private data",
    text: "Customer addresses and gate codes are visible only to signed-in crew. There is no public sign-up.",
  },
  {
    name: "Deliberately small",
    text: "Not payroll, not billing, not a customer portal, not GPS tracking. The non-goals were written down first.",
  },
];

const features = [
  { name: "Time tracking", text: "One-tap clock in and out, missed-punch corrections, weekly totals and a timesheet sent by text." },
  {
    name: "Routes and accounts",
    text: "Recurring routes for paired days, one-date changes, moves to another day, and pool records with notes, alerts and customers.",
  },
  { name: "Service reports", text: "Readings and a photo emailed to the customer, with a history and delivery status for the owner." },
  { name: "Repairs", text: "Technicians flag broken equipment; the owner triages each one as Open, Waiting or Fixed." },
];

const decisions = [
  {
    title: "The clock is the home screen.",
    text: "The most frequent action gets the most space: one dominant button, the running time and the week’s total. A database rule makes a second open shift impossible, so a nervous double tap can’t create overlapping hours.",
    screen: screen["poolshark-clock"],
  },
  {
    title: "Routes follow the paper lists.",
    text: "Many pools are serviced twice a week. Instead of two routes that drift apart, a paired route runs on both days with one stop order, and a stop serviced once is marked \u201cSat only\u201d, the way the printed lists already worked.",
    screen: screen["poolshark-route"],
  },
  {
    title: "Built for no signal.",
    text: "Opening today’s route preloads every stop, so pool pages open in a dead zone. A service report is saved on the phone as a draft and only cleared once the server confirms the email went out.",
    screen: screen["poolshark-pool"],
  },
  {
    title: "Repairs are a queue, not a conversation.",
    text: "Anyone can flag broken equipment in a sentence. The owner sees every open repair on the overview and moves it through Open, Waiting and Fixed, and the crew can see a problem is already known.",
    screen: screen["poolshark-overview"],
  },
  {
    title: "Edit once, everyone sees it.",
    text: "The owner edits a route in one place. A one-day change is a snapshot for that date and never touches the weekly template, and saving the stop order is all-or-nothing.",
    screen: screen["poolshark-editor"],
  },
];

const architecture = [
  {
    name: "Authentication",
    text: "Better Auth with email and password and sign-up disabled; the owner creates accounts. Passwords are hashed with PBKDF2 through Web Crypto to stay inside Workers CPU limits, and sign-in is rate limited.",
  },
  {
    name: "Authorization",
    text: "Every page and server action checks identity and role. Time entries are always scoped to the signed-in user.",
  },
  {
    name: "Time",
    text: "UTC timestamps, one company time zone, and weekly hours rounded once at the end. Tested across daylight saving changes, midnight shifts and split days.",
  },
  {
    name: "Email",
    text: "Service reports go through the Resend API with an idempotency key per attempt, so a retry on a bad connection never sends twice. Photos are emailed, never stored.",
  },
  {
    name: "Change",
    text: "Versioned database migrations and an automated test suite that runs against a real database.",
  },
];

function PoolShark() {
  return (
    <article>
      <CaseHeader project={poolShark} meta={meta} />

      <div className={`wrap ${styles.lead}`}>
        <PhoneRow screens={allScreens} label="Pool Shark screens" />
        <p className={`meta ${styles.disclosure}`}>{poolShark.disclosure}</p>
      </div>

      <CaseSection id="problem" title="Problem">
        <Lead>Pool service runs on small, time-sensitive facts: who’s working, which pools are on today’s route, which gate code changed, which pump is leaking.</Lead>
        <Prose>
          <p>
            At this company, those facts lived in group texts and a paper notebook. Hours were typed out by hand and
            texted to the owner each week. Route changes and gate codes travelled by message and scrolled away.
            Equipment problems went into the notebook, when they made it there.
          </p>
          <p>
            I knew this workflow from working in the industry, so I started with the people in it: technicians on
            phones between stops, and an owner who needed the whole picture without having to ask for it.
          </p>
        </Prose>
      </CaseSection>

      <CaseSection id="constraints" title="Constraints">
        <Points items={constraints} />
      </CaseSection>

      <CaseSection id="solution" title="Solution">
        <Lead>One installable web app with two faces. Technicians land on a time clock with today’s route beneath it; the owner lands on a live crew overview with open repairs.</Lead>
        <Points items={features} />
      </CaseSection>

      <CaseSection id="decisions" title="Key UX decisions" wide>
        <Decisions items={decisions} />
      </CaseSection>

      <CaseSection id="architecture" title="Architecture" wide>
        <Lead>One Next.js app on Cloudflare Workers with a D1 database. No separate API server and nothing to patch.</Lead>
        <ArchDiagram
          label="Pool Shark architecture"
          path={[
            { name: "Phone", note: "Installable web app; preloads today’s stops; keeps report drafts on the device" },
            { name: "Next.js on Cloudflare Workers", note: "Pages and server actions; identity and role checked on every change" },
            { name: "Cloudflare D1", note: "SQLite with Drizzle ORM and versioned migrations" },
          ]}
          services={[
            { role: "Sessions and roles", name: "Better Auth" },
            { role: "Service report email", name: "Resend" },
          ]}
        />
        <div className={styles.archPoints}>
          <Points items={architecture} />
        </div>
      </CaseSection>

      <CaseSection id="outcome" title="Outcome">
        <Lead>Pool Shark has been in production since November 2026 for the owner and four technicians, covering about 300 pools.</Lead>
        <Prose>
          <p>
            Timesheets, route changes, service reports and repairs that used to travel by text and notebook now live
            in one place, and the weekly timesheet arrives in the format the owner already uses. I designed it, built
            it, deployed it and still maintain it.
          </p>
        </Prose>
      </CaseSection>

      <NextProject project={rosterBoss} />
    </article>
  );
}

export default PoolShark;
