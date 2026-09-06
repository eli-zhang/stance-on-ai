import election from './elections/2026-11-03-general.json';
import candidates from './candidates/index.json';
import stances from './stances/index.json';
import region from './region.json';
import glossary from './glossary.json';

const candidateMap = Object.fromEntries(candidates.map((c) => [c.id, c]));

export function getElection() {
  return election;
}

export function getRegion() {
  return region;
}

export function getGlossary() {
  return glossary;
}

export function getCandidate(id) {
  return candidateMap[id] || null;
}

export function getStance(candidateId) {
  return stances[candidateId] || {
    candidateId,
    researchStatus: 'pending',
    summary: 'Research on this candidate has not yet been completed.',
    indicators: ['research_pending'],
    topics: [],
    lastResearched: null,
  };
}

export function getContestCandidates(contest) {
  if (contest.isMeasure) return [];
  return contest.candidateIds
    .map((id) => getCandidate(id))
    .filter(Boolean);
}

export function getAllCandidatesWithContext() {
  return election.contests.flatMap((contest) =>
    getContestCandidates(contest).map((candidate) => ({
      candidate,
      contest,
      stance: getStance(candidate.id),
    }))
  );
}

export const LEVEL_ORDER = ['federal', 'state', 'local'];
export const LEVEL_LABELS = {
  federal: 'Federal',
  state: 'State & Regional',
  local: 'Local',
};
