const entities = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ', ndash: '–', mdash: '—' };

function plain(raw = '') {
  return raw
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (all, key) => {
      if (key[0] !== '#') return Object.hasOwn(entities, key) ? entities[key] : all;
      const point = Number(key.slice(1).replace(/^x/i, '0x'));
      return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '';
    })
    .replace(/(?:\*\*|__|\x60|[\u2196-\u2199]\uFE0F?)/g, '')
    .replace(/\s+/g, ' ').trim();
}

function summary(raw) {
  const value = plain(raw).replace(/;\s+([a-z])/gi, (_, letter) => '. ' + letter.toUpperCase());
  if (value.length <= 200) return value;
  const first = value.match(/^.{30,199}?[.!?](?=\s|$)/);
  return first?.[0] ?? value.slice(0, 197).replace(/\s+\S*$/, '') + '…';
}

function links(raw = '') {
  return (raw.match(/https:\/\/[^\s<>"')\]]+/gi) ?? []).flatMap(text => {
    try {
      const url = new URL(text.replace(/[.,;:]+$/, ''));
      return !url.username && !url.password ? [url.href] : [];
    } catch {
      return [];
    }
  });
}

function stars(raw) {
  const match = plain(raw).replaceAll(',', '').match(/^(\d+(?:\.\d+)?)\s*([km])?/i);
  if (!match) return null;
  const scale = { k: 1000, m: 1000000 }[match[2]?.toLowerCase()] ?? 1;
  return Math.round(Number(match[1]) * scale);
}

function projectFrom(title, category, body) {
  const name = plain(title);
  const slug = name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  const fields = new Map();
  const features = [];
  let key;
  for (const line of body.split('\n')) {
    const field = line.match(/^-\s+\*\*([^*:]+):\*\*\s*(.*)$/);
    if (field) {
      key = field[1].toLowerCase().replaceAll('’', "'");
      if (fields.has(key)) throw new Error('Duplicate field in ' + name + ' · ' + key);
      fields.set(key, field[2]);
    } else if (key === 'key features' && /^\s+- /.test(line)) {
      features.push(summary(line.trim().slice(2)));
    }
  }
  const get = key => fields.get(key) ?? '';
  const repo = links(get('repo'))[0]?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/i)?.[1];
  const added = plain(get('added'));
  const description = summary(get('what it does'));
  if (!slug || !repo || !description || !plain(get('license'))) {
    throw new Error('Missing title, GitHub repository, description or license for ' + title);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(added) || !Number.isFinite(Date.parse(added)) ||
      new Date(added).toISOString().slice(0, 10) !== added) {
    throw new Error('Invalid added date for ' + name);
  }
  const hosting = plain(get('self-host'))
    .replace(/(?:;\s*(?:official )?(?:installation )?(?:guide|quickstart|documentation|instructions)(?: at|:)?\s*)?https?:\/\/\S+/gi, '')
    .replace(/\s+(?:Documentation|Installation guide|Hosting guide|Docker guide)\.$/, '')
    .trim();
  const external = links([get('website'), get('homepage'), get('self-host'), get('upstream'), get('source')].join(' '))
    .find(url => !['github.com', 'codeberg.org', 'gitlab.com'].includes(new URL(url).hostname));
  const source = links(get('source'))[0] ?? links(get('upstream'))[0] ?? links(get('self-host'))[0] ?? '';
  return {
    name, slug, repo, url: 'https://github.com/' + repo, category, stars: stars(get('stars')),
    license: plain(get('license')), description, hosting: summary(hosting),
    why: summary(get("why it's useful").replace(/\s+Already using for .+$/, '').replace(/; (?:complements|overlaps) [^.]+\./, '.')), added,
    stack: plain(get('stack')), status: summary(get('status')), features, website: external ?? '', source,
  };
}

export function buildCatalog(markdown) {
  const text = markdown.replace(/\r\n?/g, '\n');
  const categories = [...text.matchAll(/^\| \[([^\]]+)\]\(#[^)]+\) \|/gm)].map(row => plain(row[1]));
  const projects = [];
  const seen = new Set();
  for (const section of text.split(/^## /m).slice(1)) {
    const category = plain(section.split('\n', 1)[0]);
    if (!categories.includes(category)) {
      if (/^- \*\*Repo:\*\*/m.test(section)) throw new Error('Unindexed category ' + category);
      continue;
    }
    for (const block of section.split(/^### /m).slice(1)) {
      const entry = projectFrom(block.split('\n', 1)[0], category, block);
      for (const key of [entry.slug, entry.repo.toLowerCase()]) {
        if (seen.has(key)) throw new Error('Duplicate project ' + key);
        seen.add(key);
      }
      projects.push(entry);
    }
  }
  if (projects.length !== (text.match(/^- \*\*Repo:\*\*/gm) ?? []).length) {
    throw new Error('A repository is missing a project heading.');
  }
  if (!projects.length || categories.length !== new Set(categories).size ||
      categories.some(cat => !projects.some(project => project.category === cat))) {
    throw new Error('Empty or duplicate category. Check the README table of contents.');
  }
  const updated = projects.reduce((latest, { added }) => added > latest ? added : latest, '');
  return { updated, categories, projects };
}
