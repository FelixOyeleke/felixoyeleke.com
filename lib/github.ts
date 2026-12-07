/** GitHub accounts whose contributions are added together on the home page calendar. */
export const githubAccounts = ["felixoyeleke", "felixoyeleke10"] as const;

export type ContributionDay = { date: string; count: number };
export type ContributionCalendar = { days: ContributionDay[]; total: number };

/** How often the calendar is refreshed, in seconds. */
const REFRESH = 6 * 60 * 60;

/**
 * One account's daily contribution counts for the last year.
 * Uses the GraphQL API when GITHUB_TOKEN is set (any token works; it needs no scopes), otherwise
 * reads the public calendar page. Private work is included either way only when the account has
 * "Include private contributions on my profile" switched on.
 */
async function fetchAccount(login: string): Promise<ContributionDay[]> {
  const token = process.env.GITHUB_TOKEN;
  return token ? fetchFromApi(login, token) : fetchFromProfile(login);
}

async function fetchFromApi(login: string, token: string): Promise<ContributionDay[]> {
  const query = `query($login: String!) {
    user(login: $login) { contributionsCollection { contributionCalendar {
      weeks { contributionDays { date contributionCount } }
    } } }
  }`;
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login } }),
    next: { revalidate: REFRESH },
  });
  if (!response.ok) throw new Error(`GitHub API ${response.status} for ${login}`);
  const json = await response.json();
  const weeks: { contributionDays: { date: string; contributionCount: number }[] }[] =
    json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];
  if (!weeks.length) throw new Error(`GitHub API returned no calendar for ${login}`);
  return weeks.flatMap((week) => week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount })));
}

async function fetchFromProfile(login: string): Promise<ContributionDay[]> {
  const response = await fetch(`https://github.com/users/${login}/contributions`, { next: { revalidate: REFRESH } });
  if (!response.ok) throw new Error(`GitHub profile ${response.status} for ${login}`);
  const html = await response.text();

  // Each day is a <td data-date id="contribution-day-component-…">; its count is in a <tool-tip for="that id">.
  const dateById = new Map<string, string>();
  for (const [cell] of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    if (date && id) dateById.set(id, date);
  }
  const days: ContributionDay[] = [];
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const date = dateById.get(id);
    if (!date) continue;
    const count = Number(text.match(/^([\d,]+) contributions?/)?.[1].replace(/,/g, "") ?? 0);
    days.push({ date, count });
  }
  if (!days.length) throw new Error(`Could not read the contribution calendar for ${login}`);
  return days;
}

/** Daily contributions across all `githubAccounts`, summed by date, oldest first. Null if GitHub can't be reached. */
export async function getContributionCalendar(): Promise<ContributionCalendar | null> {
  try {
    const accounts = await Promise.all(githubAccounts.map(fetchAccount));
    const byDate = new Map<string, number>();
    for (const day of accounts.flat()) byDate.set(day.date, (byDate.get(day.date) ?? 0) + day.count);
    const days = [...byDate].map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date));
    return { days, total: days.reduce((sum, day) => sum + day.count, 0) };
  } catch (error) {
    console.error("GitHub contribution calendar unavailable:", error);
    return null;
  }
}
