import { getContributionCalendar, githubAccounts, type ContributionDay } from "@/lib/github";

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT = 28; // room for the weekday labels
const TOP = 16; // room for the month labels
const DAY_MS = 24 * 60 * 60 * 1000;

const dayOf = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));

function describe(day: ContributionDay) {
  const when = new Date(dayOf(day.date)).toLocaleDateString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const what = day.count === 0 ? "No contributions" : `${day.count} contribution${day.count === 1 ? "" : "s"}`;
  return `${what} on ${when}`;
}

/** Shade 0–4, scaled to the busiest day, like GitHub's own calendar. */
function level(count: number, max: number) {
  return count === 0 ? 0 : Math.min(4, Math.max(1, Math.ceil((count / max) * 4)));
}

export async function GitHubActivity() {
  const calendar = await getContributionCalendar();
  if (!calendar || calendar.days.length === 0) return null;

  const { days, total } = calendar;
  const max = Math.max(1, ...days.map((day) => day.count));

  // Columns are weeks starting on Sunday; rows are weekdays.
  const start = dayOf(days[0].date);
  const offset = new Date(start).getUTCDay();
  const cells = days.map((day) => {
    const index = Math.round((dayOf(day.date) - start) / DAY_MS) + offset;
    return { day, week: Math.floor(index / 7), weekday: index % 7 };
  });
  const weeks = cells[cells.length - 1].week + 1;

  // A month label sits over the first full week of that month, skipped when it would crowd the previous one
  // or run past the right edge.
  const months: { week: number; label: string }[] = [];
  for (const { day, week, weekday } of cells) {
    if (weekday !== 0 || week > weeks - 3) continue;
    const date = new Date(dayOf(day.date));
    if (date.getUTCDate() > 7) continue;
    if (months.length && week - months[months.length - 1].week < 3) continue;
    months.push({ week, label: date.toLocaleDateString("en-CA", { month: "short", timeZone: "UTC" }) });
  }

  const width = LEFT + weeks * STEP - GAP;
  const height = TOP + 7 * STEP - GAP;
  const totalText = `${total.toLocaleString("en-CA")} contribution${total === 1 ? "" : "s"} in the last year`;

  return (
    <section className="hub-section github-activity" aria-labelledby="github-activity-title">
      <div className="hub-section-heading">
        <h2 className="hub-label" id="github-activity-title">
          GitHub activity
        </h2>
        <p>{totalText}, across both accounts.</p>
      </div>
      <div className="github-calendars">
        <div className="github-calendar">
          {/* On phones the calendar keeps a readable size and scrolls sideways, opening on the latest months */}
          <div className="github-calendar-scroll">
          <svg
            className="github-calendar-svg"
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`GitHub contribution calendar: ${totalText}.`}
          >
            {months.map((month) => (
              <text key={month.week} className="github-calendar-text" x={LEFT + month.week * STEP} y={9}>
                {month.label}
              </text>
            ))}
            {[
              [1, "Mon"],
              [3, "Wed"],
              [5, "Fri"],
            ].map(([row, label]) => (
              <text key={label} className="github-calendar-text" x={0} y={TOP + (row as number) * STEP + 8}>
                {label}
              </text>
            ))}
            {/* Empty days are drawn as one path, which keeps the page light; active days get a hover label */}
            <path
              className="github-day"
              d={cells
                .filter(({ day }) => day.count === 0)
                .map(({ week, weekday }) => `M${LEFT + week * STEP} ${TOP + weekday * STEP}h${CELL}v${CELL}h-${CELL}z`)
                .join("")}
            />
            {cells
              .filter(({ day }) => day.count > 0)
              .map(({ day, week, weekday }) => (
                <rect
                  key={day.date}
                  className={`github-day github-day--${level(day.count, max)}`}
                  x={LEFT + week * STEP}
                  y={TOP + weekday * STEP}
                  width={CELL}
                  height={CELL}
                >
                  <title>{describe(day)}</title>
                </rect>
              ))}
          </svg>
          </div>
          <span className="github-calendar-label">
            Combined activity {"·"}{" "}
            {githubAccounts.map((username, index) => (
              <span key={username}>
                {index > 0 && " + "}
                <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer">
                  @{username}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
