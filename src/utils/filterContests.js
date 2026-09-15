import { getAllCandidatesWithContext } from '../data';

export function filterContests(contests, { district, searchQuery }) {
  const query = searchQuery?.trim().toLowerCase() || '';

  return contests
    .map((contest) => {
      if (contest.isMeasure) {
        if (query && !contest.title.toLowerCase().includes(query)) {
          return null;
        }
        return contest;
      }

      if (district && contest.district && contest.district !== district) {
        return null;
      }

      const candidates = contest.candidateIds
        .map((id) => {
          const entry = getAllCandidatesWithContext().find(
            (e) => e.candidate.id === id
          );
          return entry;
        })
        .filter(Boolean);

      const filteredCandidates = query
        ? candidates.filter(({ candidate, contest: c, stance }) => {
          const summaryText = Array.isArray(stance.summary)
            ? stance.summary.map((s) => (typeof s === 'string' ? s : s.text || '')).join(' ')
            : (stance.summary || '');
          const haystack = [
            candidate.name,
            c.title,
            summaryText,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(query);
        })
        : candidates;

      if (filteredCandidates.length === 0) {
        if (query) return null;
        if (district && contest.district && contest.district !== district) {
          return null;
        }
      }

      return { ...contest, filteredCandidates };
    })
    .filter(Boolean);
}

export function groupContestsByLevel(contests) {
  const groups = { federal: [], state: [], local: [] };
  contests.forEach((contest) => {
    if (groups[contest.level]) {
      groups[contest.level].push(contest);
    }
  });
  return groups;
}
