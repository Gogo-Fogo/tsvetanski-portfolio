// Checks the live site from outside: tampering, missing protections, DNS changes, renewals and
// newly registered lookalike domains. .github/workflows/security.yml runs it every morning, and a
// failed run makes GitHub email the owner.
//
//   node scripts/security-watch.mjs
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const DOMAIN = "tsvetanski.com";
const SITE = `https://www.${DOMAIN}`;
const NAMESERVERS = ["ns1.siteground.net", "ns2.siteground.net"];
// Lookalikes already reviewed and judged harmless. Add one here to stop its daily alert.
const REVIEWED_LOOKALIKES = new Set([]);

const problems = [];
const warnings = [];
const expect = (ok, message) => { if (!ok) problems.push(message); };
const daysUntil = (date) => (new Date(date) - Date.now()) / 86_400_000;

async function get(url, options = {}) {
  let failure;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    try {
      const response = await fetch(url, { ...options, signal: AbortSignal.timeout(10_000) });
      if (response.status < 500 && response.status !== 429) return response;
      failure = new Error(`${new URL(url).host} returned ${response.status}`);
    } catch (error) { failure = error; }
  }
  throw failure;
}

/** Answers as lower-case strings. An empty list means the name or record doesn't exist. */
async function dns(name, type) {
  const response = await get(`https://cloudflare-dns.com/dns-query?name=${name}&type=${type}`, { headers: { accept: "application/dns-json" } });
  const { Status, Answer = [] } = await response.json();
  if (Status !== 0 && Status !== 3) throw new Error(`DNS lookup for ${name} failed with status ${Status}`);
  return Answer.map(({ data }) => data.toLowerCase().replace(/\.$/, ""));
}

async function checkPage() {
  const response = await get(SITE);
  const html = await response.text();
  const contact = await readFile(new URL("../src/content/contact.ts", import.meta.url), "utf8");
  const constant = (name) => contact.match(new RegExp(`${name} = '([^']+)'`))[1];
  expect(response.ok, `The homepage returned ${response.status}`);
  expect(response.url.startsWith(SITE), `The homepage redirects to ${response.url}`);
  expect(html.includes(`mailto:${constant("CONTACT_EMAIL")}`), "The homepage no longer shows your email address");
  expect(html.includes(constant("LINKEDIN_URL")), "The homepage no longer shows your LinkedIn link");
  for (const name of ["content-security-policy", "strict-transport-security", "x-content-type-options", "x-frame-options"]) {
    expect(response.headers.has(name), `The ${name} header is missing`);
  }
}

async function checkResume() {
  const hash = (data) => createHash("sha256").update(data).digest("hex");
  const [live, local] = await Promise.all([
    get(`${SITE}/resume.pdf`).then((response) => response.arrayBuffer()),
    readFile(new URL("../public/resume.pdf", import.meta.url)),
  ]);
  expect(hash(Buffer.from(live)) === hash(local), "The live resume differs from the one in the repo");
}

async function checkSecurityTxt() {
  const response = await get(`${SITE}/.well-known/security.txt`);
  const expires = response.ok && (await response.text()).match(/^Expires: (.+)$/m)?.[1];
  expect(expires, "security.txt is missing");
  if (expires) expect(daysUntil(expires) > 30, `security.txt expires on ${expires}. Set a new date within a year`);
}

async function checkDns() {
  const [nameservers, www, dmarc] = await Promise.all([dns(DOMAIN, "NS"), dns(`www.${DOMAIN}`, "CNAME"), dns(`_dmarc.${DOMAIN}`, "TXT")]);
  expect(nameservers.sort().join() === NAMESERVERS.join(), `Nameservers changed to ${nameservers.join(", ") || "nothing"}`);
  expect(/\.vercel-dns(-\d+)?\.com$/.test(www[0] ?? ""), `www no longer points to Vercel: ${www[0] ?? "no record"}`);
  if (!/p=reject/.test(dmarc[0] ?? "")) warnings.push(`Email can still be faked from @${DOMAIN}: DMARC is not set to p=reject`);
}

async function checkRegistration() {
  const record = await get(`https://rdap.verisign.com/com/v1/domain/${DOMAIN}`).then((response) => response.json());
  const expires = record.events.find(({ eventAction }) => eventAction === "expiration").eventDate;
  expect(daysUntil(expires) > 30, `${DOMAIN} expires on ${expires}. Renew it`);
  expect(record.status.includes("client transfer prohibited"), `The transfer lock on ${DOMAIN} is off`);
}

/** Other endings, dropped, doubled or swapped letters, and letters that look or sound alike. */
function lookalikes() {
  const name = DOMAIN.split(".")[0];
  const names = new Set([`georgi${name}`, `georgi-${name}`, `${name}-portfolio`, `${name}portfolio`]);
  const similar = { t: ["f"], s: ["z"], v: ["w", "u"], e: ["a"], a: ["e", "o"], n: ["m"], k: ["c"], i: ["l", "1", "y", "j"] };
  for (let i = 0; i < name.length; i += 1) {
    const [before, letter, after] = [name.slice(0, i), name[i], name.slice(i + 1)];
    names.add(before + after);
    names.add(before + letter + letter + after);
    if (after) names.add(before + after[0] + letter + after.slice(1));
    for (const other of similar[letter] ?? []) names.add(before + other + after);
  }
  names.delete(name);
  const endings = ["net", "org", "dev", "io", "me", "co", "app", "info", "xyz", "site", "online", "us", "ai", "pro", "tech"];
  return [
    ...[...names].map((other) => `${other}.com`),
    ...[name, `georgi${name}`, `georgi-${name}`].flatMap((base) => endings.map((ending) => `${base}.${ending}`)),
  ];
}

async function checkLookalikes() {
  const queue = lookalikes();
  const total = queue.length;
  await Promise.all(Array.from({ length: 15 }, async () => {
    for (let domain = queue.pop(); domain; domain = queue.pop()) {
      if (!REVIEWED_LOOKALIKES.has(domain) && (await dns(domain, "NS")).length) {
        problems.push(`Lookalike domain registered: ${domain}. Check who runs it, then report it or add it to REVIEWED_LOOKALIKES`);
      }
    }
  }));
  console.log(`Looked up ${total} lookalike domains.`);
}

await Promise.all([checkPage, checkResume, checkSecurityTxt, checkDns, checkRegistration, checkLookalikes].map(async (check) => {
  try { await check(); } catch (error) { problems.push(`${check.name} could not finish: ${error.message}`); }
}));

for (const warning of warnings) console.log(`::warning::${warning}`);
for (const problem of problems) console.log(`::error::${problem}`);
if (problems.length) process.exitCode = 1;
else console.log("Everything looks right.");
