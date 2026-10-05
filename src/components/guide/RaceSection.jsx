import styled from 'styled-components';
import { Row, Col } from 'react-bootstrap';
import CandidateCard from './CandidateCard';
import { getContestCandidates } from '../../data';

const RaceBlock = styled.div`
  margin-bottom: 2.5rem;
  scroll-margin-top: 5rem;
`;

const RaceTitle = styled.h3`
  font-family: 'Newsreader', serif;
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
`;

const RaceMeta = styled.p`
  color: #666;
  font-size: 1rem;
  font-family: 'Newsreader', serif;
  font-weight: 300;
  margin-bottom: 1rem;
`;

const RankedChoiceBadge = styled.span`
  background-color: #f1f1ef;
  color: #495057;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 2.5px 7px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  user-select: none;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  margin-top: -4px;
`;

export default function RaceSection({
  contest,
  filteredCandidates,
  selectedCategories = [],
  onInfo,
  highlighted,
}) {
  if (contest.isMeasure) {
    return (
      <RaceBlock id={contest.id}>
        <RaceTitle>{contest.title}</RaceTitle>
        <RaceMeta>
          Measure details will be published when the official voter guide is
          available from the Department of Elections.
        </RaceMeta>
      </RaceBlock>
    );
  }

  const candidates =
    filteredCandidates ||
    getContestCandidates(contest).map((candidate) => ({ candidate, contest }));

  return (
    <RaceBlock
      id={contest.id}
      style={highlighted ? { background: '#fffef5', padding: '1rem', borderRadius: 8 } : undefined}
    >
      <RaceTitle>{contest.title}</RaceTitle>
      <RaceMeta>
        {contest.rankedChoice && (
          <RankedChoiceBadge className="me-2">
            Ranked-choice voting
          </RankedChoiceBadge>
        )}
        {contest.seats && `${contest.seats} seats · `}
        {candidates.length} candidate{candidates.length !== 1 ? 's' : ''}
      </RaceMeta>
      <Row xs={1} md={2} lg={3} className="g-3">
        {candidates.map(({ candidate, contest: c }) => (
          <Col key={candidate.id}>
            <CandidateCard
              candidate={candidate}
              contest={c || contest}
              selectedCategories={selectedCategories}
              onInfo={onInfo}
            />
          </Col>
        ))}
      </Row>
    </RaceBlock>
  );
}
