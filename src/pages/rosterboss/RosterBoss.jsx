import { poolShark, rosterBoss } from "../../content/projects";
import CaseHeader from "../../components/case/CaseHeader";
import ScrollProgress from "../../components/case/ScrollProgress";
import CaseSection from "../../components/case/CaseSection";
import { Lead, Points, Prose } from "../../components/case/Prose";
import Decisions from "../../components/case/Decisions";
import ArchDiagram from "../../components/case/ArchDiagram";
import NextProject from "../../components/case/NextProject";
import DevPlaceholder from "../../components/case/DevPlaceholder";
import FeatureSpec from "../../components/work/FeatureSpec";
import ProductShot from "../../components/work/ProductShot";
import styles from "./RosterBoss.module.css";

const meta = [
  { label: "Role", value: rosterBoss.role },
  { label: "Team", value: rosterBoss.team },
  { label: "Timeline", value: rosterBoss.timeline },
  {
    label: "Status",
    value: (
      <>
        Live at{" "}
        <a href={rosterBoss.live} target="_blank" rel="noopener">
          rosterboss.io<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </>
    ),
  },
  { label: "Stack", value: rosterBoss.stack.join(" · ") },
];

const planner = [
  {
    title: "Drag-and-drop groups",
    text: "Officers drag players into groups of five for 10, 20 and 40-player raids, with a bench for standbys. Buff and debuff coverage updates as the lineup changes, so gaps are visible before raid night.",
    screen: rosterBoss.screens.buffs,
  },
  {
    title: "Hard rules and soft warnings",
    text: "Some problems make a raid invalid: a player booked twice, a full group, a character who has left the guild, or one already locked out of that raid. Those block the move and explain why. Role balance, empty spots and missing buffs show as warnings and never block. None of it uses a modal.",
  },
  {
    title: "Changes after publishing",
    text: "If someone reports an absence after the roster is published, their slot is highlighted so an officer can replace them, move someone, or leave the spot empty on purpose. Republishing edits the existing Discord post instead of adding a new one.",
    screen: rosterBoss.screens.guild,
  },
  {
    title: "Phone layout",
    text: "The planner has a separate phone layout, and double-clicking a player places them without dragging. Past raids work as templates, and last week’s lineup can be copied forward.",
    screen: rosterBoss.media.phone,
  },
];

const integrations = [
  {
    name: "Game sign-in",
    text: "Sign-in uses the game publisher’s OAuth. The guild leader is verified against the live in-game guild roster instead of a form, and rosters resync daily.",
  },
  {
    name: "Members without accounts",
    text: "Members never have to register. Officers link alts to players by hand, and when a member does sign in, their verified characters replace the manual links.",
  },
  {
    name: "Discord without a bot",
    text: "Slash commands and buttons arrive as signed HTTPS requests to the web app, and announcements go out through webhooks. There’s no bot process to host and the app holds no bot permissions.",
  },
  {
    name: "Privacy",
    text: "Announcements mention only the players in that raid. Absence notes stay on the site, officers never see members’ account identifiers, and user tokens are never stored.",
  },
];

const architecture = [
  {
    name: "Services own the rules",
    text: "Every use case takes the acting user and resolves the guild from their own membership. The client never supplies a guild id or a role, so isolation between guilds doesn’t depend on the UI.",
  },
  {
    name: "One path for every surface",
    text: "Pages, server actions, route handlers and Discord commands all call the same services, so a rule written once applies everywhere.",
  },
  {
    name: "Safe concurrent edits",
    text: "Planner writes run in a transaction under a per-guild lock and return readable failures instead of exceptions.",
  },
  {
    name: "Adapters and real tests",
    text: "External services sit behind adapters. Tests run the services end to end against a real PostgreSQL database with fake integrations, covering permissions, cross-guild isolation and failure paths.",
  },
];

const decisions = [
  {
    name: "Changing direction without a rewrite",
    text: "When the pilot guild proposed putting the roster builder first, we built that on the existing code instead of starting over.",
  },
  {
    name: "Written decisions",
    text: "Every product decision is recorded with a date. The newest entry on a topic wins, and superseded entries are marked rather than deleted.",
  },
  {
    name: "Characters come from the game",
    text: "There’s no manual guild or character creation. The in-game roster is the only source of characters, so a roster can’t drift from the game.",
  },
];

function RosterBoss() {
  return (
    <article style={{ "--tint": rosterBoss.tint }}>
      <ScrollProgress />
      <CaseHeader project={rosterBoss} meta={meta} />

      <div className={`wrap ${styles.lead}`}>
        <ProductShot desktop={rosterBoss.media.desktop} phone={rosterBoss.media.phone} />
        <p className={`meta ${styles.disclosure}`}>{rosterBoss.disclosure}</p>
      </div>

      <CaseSection id="overview" title="Overview">
        <Lead>Planning a guild raid means sorting the roster into balanced groups, covering the right buffs, working around absences and telling everyone where they’re playing.</Lead>
        <Prose>
          <p>
            Most guilds do this across a spreadsheet, a calendar and a Discord channel. RosterBoss handles it in one
            place: the roster syncs from the game, officers build the lineup, members report their availability, and
            the final roster is posted to the site and to Discord.
          </p>
        </Prose>
        <div className={styles.spec}>
          <FeatureSpec features={rosterBoss.features} label="RosterBoss workflows" stacked />
        </div>
      </CaseSection>

      <CaseSection id="role" title="My role">
        <Lead>RosterBoss is a collaboration. I designed and built the application, and two collaborators have shaped where it’s going.</Lead>
        <Prose>
          <p>
            I built the data model, the service layer and permissions, the planner, the integrations and the
            interface. Much of the product direction comes from the leader of our pilot guild, including the decision
            to put the roster builder first. A second contributor is reworking the release and CI workflow.
          </p>
        </Prose>
      </CaseSection>

      <CaseSection id="planner" title="The planner" wide>
        <Decisions items={planner} />
      </CaseSection>

      <CaseSection id="integrations" title="Integrations">
        <Lead>Most of the difficult work was in the integrations: verifying who someone is in the game, and reaching players in Discord without running a bot.</Lead>
        <Points items={integrations} />
        <DevPlaceholder shot="A published roster in Discord, and the member’s phone page for reporting an absence" />
      </CaseSection>

      <CaseSection id="architecture" title="Architecture" wide>
        <Lead>One TypeScript codebase, one PostgreSQL database and two processes: the web app and a background worker.</Lead>
        <ArchDiagram
          label="RosterBoss architecture"
          path={[
            { name: "Browser and Discord", note: "Pages, server actions, and signed interaction requests" },
            { name: "Next.js 16", note: "Routes, OAuth callbacks and the Discord interactions endpoint" },
            { name: "Services", note: "Every rule and permission; resolves the guild from the actor" },
            { name: "PostgreSQL", note: "Drizzle ORM with forward-only migrations" },
          ]}
          services={[
            { role: "Daily roster sync and cleanup", name: "Worker process" },
            { role: "Sign-in and roster", name: "Game publisher API" },
            { role: "Commands and announcements", name: "Discord" },
            { role: "Hosting and deploys", name: "Render" },
          ]}
        />
        <div className={styles.archPoints}>
          <Points items={architecture} />
        </div>
      </CaseSection>

      <CaseSection id="decisions" title="Decisions">
        <Points items={decisions} />
      </CaseSection>

      <CaseSection id="status" title="Status">
        <Lead>Live at rosterboss.io and used by its pilot guild.</Lead>
        <Prose>
          <p>
            Current work comes from issues found in real use, such as filtering the calendar by team for guilds that
            run more than one. The source code is private.
          </p>
        </Prose>
      </CaseSection>

      <NextProject project={poolShark} />
    </article>
  );
}

export default RosterBoss;
