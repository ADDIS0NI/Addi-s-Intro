// The two ideas behind the MDM Hub's duplicate check, small enough to run in a browser.
// 1. Trigram similarity: break each name into 3-letter pieces and compare the sets.
// 2. Edit distance (dynamic programming): how many single-letter edits turn one name into the other.

export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Same padding rule as PostgreSQL's pg_trgm: two spaces before each word, one after.
export function trigrams(text) {
  const set = new Set();
  normalize(text)
    .split(' ')
    .filter(Boolean)
    .forEach((word) => {
      const padded = `  ${word} `;
      for (let i = 0; i < padded.length - 2; i += 1) set.add(padded.slice(i, i + 3));
    });
  return set;
}

export function similarity(a, b) {
  const A = a instanceof Set ? a : trigrams(a);
  const B = b instanceof Set ? b : trigrams(b);
  if (!A.size || !B.size) return 0;
  let shared = 0;
  A.forEach((t) => {
    if (B.has(t)) shared += 1;
  });
  return shared / (A.size + B.size - shared);
}

// Classic Levenshtein distance, two rows of the DP table at a time.
export function editDistance(a, b) {
  const s = normalize(a);
  const t = normalize(b);
  if (!s.length) return t.length;
  if (!t.length) return s.length;
  let prev = Array.from({ length: t.length + 1 }, (_, j) => j);
  for (let i = 1; i <= s.length; i += 1) {
    const curr = [i];
    for (let j = 1; j <= t.length; j += 1) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[t.length];
}

export function findMatches(query, records, limit = 6) {
  const q = trigrams(query);
  return records
    .map((name) => ({ name, score: similarity(q, trigrams(name)) }))
    .sort((x, y) => y.score - x.score || x.name.localeCompare(y.name))
    .slice(0, limit)
    .map((m) => ({ ...m, distance: editDistance(query, m.name) }));
}
