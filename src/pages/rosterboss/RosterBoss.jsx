import { poolShark, rosterBoss } from "../../content/projects";
import CaseHeader from "../../components/case/CaseHeader";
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
    title: "Composition is a board, not a form.",
    text: "Officers drag players into parties of five for 10, 20 and 40-player raids, with an explicit bench for standbys. Buff and debuff coverage updates from the lineup as it changes, so gaps show up while there’s still time to fix them.",
    screen: rosterBoss.screens.buffs,
  },
  {
    title: "Block what’s wrong, advise on the rest.",
    text: "Some problems make a raid incorrect: double-booking a player, a full group, a character who has left the guild, or one already saved to that raid this reset. Those stop the move and say why. Role balance, empty spots and missing buffs are shown but never block, and none of it uses a modal.",
  },
  {
    title: "Never remove anyone silently.",
    text: "When someone reports an absence after a roster is published, their slot is highlighted for an officer to replace, move or deliberately leave empty. Republishing updates the existing announcement instead of posting a new one.",
    screen: rosterBoss.screens.guild,
  },
  {
    title: "Planning works on a phone, too.",
    text: "The planner has its own phone layout, and double-clicking a player places them without dragging. Earlier raids work as templates, and last week can be copied forward.",
    screen: rosterBoss.media.phone,
  },
];

const integrations = [
  {
    name: "Game sign-in",
    text: "Sign-in uses the game publisher’s OAuth. A guild leader is verified against the live in-game guild roster, not by filling in a form, and rosters resync daily.",
  },
  {
    name: "Members without accounts",
    text: "Members never have to register. Officers link alts to players by hand, and when a member does sign in, their verified characters override the manual links.",
  },
  {
    name: "Discord without a bot",
    text: "Slash commands and buttons arrive as signed HTTPS requests to the web app, and announcements go out through webhooks. There is no bot process to host and the app holds no bot permissions.",
  },
  {
    name: "Privacy by default",
    text: "Announcements mention only that raid’s own players, never everyone. Absence notes never leave the site, officers never see members’ account identifiers, and user tokens are never stored.",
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
    name: "Redirect, don’t restart",
    text: "When the pilot guild proposed a roster-builder-first direction, we adopted it on the existing foundation rather than starting over.",
  },
  {
    name: "Written decisions",
    text: "Every product decision is recorded with a date. The newest entry on a topic wins, and superseded ones are marked rather than deleted.",
  },
  {
    name: "Characters come from the game",
    text: "No manual guild or character creation. The in-game roster is the source of truth, which keeps every roster honest.",
  },
];

function RosterBoss() {
  return (
    <article>
      <CaseHeader project={rosterBoss} meta={meta} />

      <div className={`wrap ${styles.lead}`}>
        <ProductShot desktop={rosterBoss.media.desktop} phone={rosterBoss.media.phone} />
        <p className={`meta ${styles.disclosure}`}>{rosterBoss.disclosure}</p>
      </div>

      <CaseSection id="overview" title="Overview">
        <Lead>Raid night is a scheduling problem. A guild has to turn its roster into balanced groups, cover the right buffs, plan around who’s away and tell everyone where they’re playing.</Lead>
        <Prose>
          <p>
            That work usually spreads across a spreadsheet, a calendar and a chat channel. RosterBoss puts the whole
            loop in one place: the roster comes in from the game, officers build the raid, members report their
            availability, and the finished roster is published to the site and to Discord.
          </p>
        </Prose>
        <div className={styles.spec}>
          <FeatureSpec features={rosterBoss.features} label="RosterBoss workflows" stacked />
        </div>
      </CaseSection>

      <CaseSection id="role" title="My role">
        <Lead>RosterBoss is a collaboration. I designed and built the application, and two collaborators shaped it.</Lead>
        <Prose>
          <p>
            My work covers the data model, the service layer and permissions, the planner, the integrations and the
            interface. The product’s direction comes from working closely with the leader of our pilot guild,
            whose roster-builder-first vision reshaped the roadmap. A second contributor is reworking the release and
            CI workflow.
          </p>
        </Prose>
      </CaseSection>

      <CaseSection id="planner" title="The planner" wide>
        <Decisions items={planner} />
      </CaseSection>

      <CaseSection id="integrations" title="Integrations">
        <Lead>The hard parts live at the edges: proving who someone is in the game, and reaching players in Discord without running a bot.</Lead>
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
        <Lead>RosterBoss is live at rosterboss.io and in use by its pilot guild.</Lead>
        <Prose>
          <p>
            Next on the list are the gaps that real use has surfaced, such as filtering the calendar by team when a
            guild runs several. The source is private.
          </p>
        </Prose>
      </CaseSection>

      <NextProject project={poolShark} />
    </article>
  );
}

export default RosterBoss;
