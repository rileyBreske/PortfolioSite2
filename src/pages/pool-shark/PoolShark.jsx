import { poolShark, rosterBoss } from "../../content/projects";
import CaseHeader from "../../components/case/CaseHeader";
import ScrollProgress from "../../components/case/ScrollProgress";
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
  {
    name: "In the field",
    text: "Phones, outdoors, between stops, often in direct sun and often with weak or no signal.",
  },
  {
    name: "No IT staff",
    text: "Five users and nobody to look after servers, so nothing could need patching or monitoring.",
  },
  {
    name: "Existing habits",
    text: "The owner already used a specific weekly timesheet format for payroll. The app had to produce exactly that.",
  },
  {
    name: "Private data",
    text: "Customer addresses and gate codes are visible only to signed-in crew. There is no public sign-up.",
  },
  {
    name: "Small on purpose",
    text: "No payroll, billing, customer portal or GPS tracking. I wrote the non-goals down before starting.",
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
    title: "Time clock on the home screen",
    text: "Clocking in and out is the most common action, so it gets the most room: one large button, the running time and the week’s total. A database constraint allows only one open shift per person, so a double tap can’t create overlapping hours.",
    screen: screen["poolshark-clock"],
  },
  {
    title: "Routes that match the printed lists",
    text: "Many pools are serviced twice a week. A paired route runs on both days with one stop order, and a stop serviced on only one of those days is marked “Sat only”, the same way the printed lists worked.",
    screen: screen["poolshark-route"],
  },
  {
    title: "Works without signal",
    text: "Opening today’s route preloads every stop, so pool pages still open with no signal. Service reports are saved on the phone as drafts and only cleared after the server confirms the email was sent.",
    screen: screen["poolshark-pool"],
  },
  {
    title: "Repairs as a queue",
    text: "Anyone can flag broken equipment with a short description. The owner sees every open repair on the overview and moves it from Open to Waiting to Fixed, and the crew can see that a problem has already been reported.",
    screen: screen["poolshark-overview"],
  },
  {
    title: "Editing routes",
    text: "The owner edits each route in one place. A change for a single day is saved for that date only and leaves the weekly template alone. Saving a new stop order either fully succeeds or changes nothing.",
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
    <article style={{ "--tint": poolShark.tint }}>
      <ScrollProgress />
      <CaseHeader project={poolShark} meta={meta} />

      <div className={`wrap ${styles.lead}`}>
        <PhoneRow screens={allScreens} label="Pool Shark screens" />
        <p className={`meta ${styles.disclosure}`}>{poolShark.disclosure}</p>
      </div>

      <CaseSection id="problem" title="Problem">
        <Lead>The company ran on group texts and a paper notebook: hours, routes, gate codes and equipment problems all went through them.</Lead>
        <Prose>
          <p>
            Technicians typed their hours out by hand and texted them to the owner each week. Route changes and gate
            codes went out by message and got buried. Equipment problems were written in the notebook, when someone
            remembered.
          </p>
          <p>
            I work in the industry, so I started with the people doing the work: technicians on their phones between
            stops, and an owner who needed to know what was happening without calling around.
          </p>
        </Prose>
      </CaseSection>

      <CaseSection id="constraints" title="Constraints">
        <Points items={constraints} />
      </CaseSection>

      <CaseSection id="solution" title="Solution">
        <Lead>One installable web app with two home screens. Technicians see a time clock with today’s route under it. The owner sees who is working and which repairs are open.</Lead>
        <Points items={features} />
      </CaseSection>

      <CaseSection id="decisions" title="Design decisions" wide>
        <Decisions items={decisions} />
      </CaseSection>

      <CaseSection id="architecture" title="Architecture" wide>
        <Lead>A single Next.js app on Cloudflare Workers with a D1 database. There’s no separate API server and no server to patch.</Lead>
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
        <Lead>In production since November 2026, used by the owner and four technicians across about 300 pools.</Lead>
        <Prose>
          <p>
            Hours, route changes, service reports and repairs are in one app instead of spread across texts and a
            notebook. The weekly timesheet still comes out in the format the owner uses for payroll. I designed,
            built and deployed it, and I still maintain it.
          </p>
        </Prose>
      </CaseSection>

      <NextProject project={rosterBoss} />
    </article>
  );
}

export default PoolShark;
