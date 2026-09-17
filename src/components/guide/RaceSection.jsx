import styled from 'styled-components';
import { Row, Col, Badge } from 'react-bootstrap';
import CandidateCard from './CandidateCard';
import { getContestCandidates } from '../../data';

const RaceBlock = styled.div`
  margin-bottom: 2.5rem;
  scroll-margin-top: 5rem;
`;

const RaceTitle = styled.h3`
  font-family: 'Georgia', serif;
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
`;

const RaceMeta = styled.p`
  color: #666;
  font-size: 0.875rem;
  font-family: 'Newsreader', Georgia, serif;
  margin-bottom: 1rem;
`;

export default function RaceSection({
  contest,
  filteredCandidates,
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
          <Badge bg="light" text="dark" className="me-2">
            Ranked-choice voting
          </Badge>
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
              onInfo={onInfo}
            />
          </Col>
        ))}
      </Row>
    </RaceBlock>
  );
}
