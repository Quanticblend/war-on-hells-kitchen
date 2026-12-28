// Turns GitHub issues into site/posts.json.
// On the site: the owner's own takes, and other people's takes that the owner labeled "approved".
// If someone edits a take after it was approved, it comes down until the owner approves it again.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const TOPICS = { Comics: 'comics', Movies: 'movies', Shows: 'shows', 'Trading cards': 'cards', Manga: 'manga', 'Video games': 'games' };
const HEAT = { mild: 1, warm: 2, spicy: 3, blazing: 4, nuclear: 5, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 };
const FIELDS = ['Topic', 'Your take', 'How hot is it?', 'YouTube or other link', 'Picture or short video'];

export function isPublished(issue, owner) {
  if (issue.state !== 'OPEN') return false;
  const same = (a) => a?.toLowerCase() === owner.toLowerCase();
  if (same(issue.author?.login)) return true;
  if (!issue.labels.nodes.some((l) => l.name === 'approved')) return false;
  const events = issue.timelineItems.nodes;
  const approvals = events.filter((e) => e.label?.name === 'approved' && same(e.actor?.login)).map((e) => Date.parse(e.createdAt));
  if (!approvals.length) return false;
  const changes = events.filter((e) => e.__typename === 'RenamedTitleEvent' && !same(e.actor?.login)).map((e) => Date.parse(e.createdAt));
  if (issue.lastEditedAt && !same(issue.editor?.login)) changes.push(Date.parse(issue.lastEditedAt));
  return Math.max(...approvals) > Math.max(0, ...changes);
}

export function parseBody(body) {
  const out = {}, text = body.replace(/\r/g, '');
  let from = 0;
  const at = FIELDS.map((f) => { const i = ('\n' + text).indexOf(`\n### ${f}\n`, from); if (i >= 0) from = i + 1; return i; });
  FIELDS.forEach((f, n) => {
    if (at[n] < 0) return;
    const end = at.slice(n + 1).find((i) => i >= 0) ?? text.length;
    const v = text.slice(at[n] + f.length + 5, end).trim();
    out[f] = v === '_No response_' ? '' : v;
  });
  return out;
}

export function toPost(issue, owner) {
  const f = parseBody(issue.body || '');
  if (!TOPICS[f.Topic]) return null;
  const p = { id: String(issue.number), cat: TOPICS[f.Topic], heat: HEAT[(f['How hot is it?'] || '').toLowerCase()] || 3, title: issue.title.trim(), body: f['Your take'] || '', created: Date.parse(issue.createdAt), link: '' };
  const login = issue.author?.login;
  if (login && login.toLowerCase() !== owner.toLowerCase()) p.by = login;
  const link = (f['YouTube or other link'] || '').split(/\s/)[0];
  const yt = link.match(/^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})(?![\w-])/);
  if (/^https:\/\//.test(link)) p.link = link;
  const m = f['Picture or short video'] || '';
  const FILE = '(https:\\/\\/(?:github\\.com\\/user-attachments\\/assets|user-images\\.githubusercontent\\.com)\\/[\\w./-]+)';
  const img = m.match(new RegExp(`!\\[[^\\]]*\\]\\(${FILE}`)) || m.match(new RegExp(`<img[^>]*src="${FILE}"`));
  const vid = m.match(new RegExp(FILE));
  if (yt) { p.kind = 'youtube'; p.yt = yt[1]; p.media = `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg`; }
  else if (img) { p.kind = 'image'; p.media = img[1]; }
  else if (vid) { p.kind = 'video'; p.media = vid[1]; }
  return p;
}

async function allIssues(owner, name) {
  const query = `query($owner:String!,$name:String!,$after:String){repository(owner:$owner,name:$name){issues(first:50,after:$after,states:OPEN){pageInfo{hasNextPage endCursor}nodes{
    number title body state createdAt lastEditedAt author{login} editor{login} labels(first:20){nodes{name}}
    timelineItems(last:100,itemTypes:[LABELED_EVENT,RENAMED_TITLE_EVENT]){nodes{__typename ...on LabeledEvent{createdAt actor{login} label{name}} ...on RenamedTitleEvent{createdAt actor{login}}}}}}}}`;
  const out = [];
  for (let after = null; ;) {
    const r = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ query, variables: { owner, name, after } }) });
    const j = await r.json();
    if (!r.ok || j.errors) throw new Error('GitHub did not return the takes: ' + JSON.stringify(j.errors || j));
    const page = j.data.repository.issues;
    out.push(...page.nodes);
    if (!page.pageInfo.hasNextPage) return out;
    after = page.pageInfo.endCursor;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const repo = process.env.GITHUB_REPOSITORY, [owner, name] = repo.split('/');
  const site = JSON.parse(await readFile('site.json', 'utf8'));
  const posts = (await allIssues(owner, name)).filter((i) => isPublished(i, owner)).map((i) => toPost(i, owner)).filter(Boolean).sort((a, b) => b.created - a.created);
  await writeFile('site/posts.json', JSON.stringify({ repo, site, posts }));
  console.log(`${posts.length} takes on the site`);
}
