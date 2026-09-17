import styled from 'styled-components';
import { Badge, Button } from 'react-bootstrap';
import StanceSummary from '../stances/StanceSummary';
import { getStance } from '../../data';

const Card = styled.div`
  border: 1px solid ${(p) => (p.$disabled ? '#e2e2de' : p.$selected ? '#1a1a2e' : '#e0e0dc')};
  border-radius: 8px;
  padding: 1rem;
  background: ${(p) => (p.$disabled ? '#fafaf9' : p.$selected ? '#f8f8f6' : '#fff')};
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  opacity: ${(p) => (p.$disabled ? 0.6 : 1)};
  filter: ${(p) => (p.$disabled ? 'grayscale(0.85)' : 'none')};
  transition: opacity 0.2s ease, border-color 0.2s ease;
`;

const Name = styled.h4`
  font-family: 'Newsreader', Georgia, serif;
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
  color: ${(p) => (p.$disabled ? '#767676' : 'inherit')};
`;

const Summary = styled.div`
  font-size: 0.8125rem;
  color: ${(p) => (p.$disabled ? '#888' : '#555')};
  margin: 0;
  flex: 1;
  line-height: 1.45;
`;

// TODO: add selection later?? with maybe some rating/ordering
export default function CandidateCard({
  candidate,
  contest,
  onInfo,
}) {
  const stance = getStance(candidate.id);
  const isResearchCompleted = stance?.researchStatus === 'completed';

  // TODO: remove if we don't end up using this
  if (candidate.isPlaceholder) {
    return (
      <Card $disabled>
        <Name $disabled className="text-muted">{candidate.name}</Name>
        <Summary $disabled>Filing deadline has not passed; roster may change.</Summary>
      </Card>
    );
  }

  return (
    <Card $disabled={!isResearchCompleted}>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <Name $disabled={!isResearchCompleted}>{candidate.name}</Name>
        <div className="d-flex gap-1 flex-shrink-0">
          {candidate.incumbent && (
            <Badge bg="secondary" pill>
              Incumbent
            </Badge>
          )}
          {candidate.party && (
            <Badge bg="light" text="dark" pill>
              {candidate.party}
            </Badge>
          )}
        </div>
      </div>
      <Summary $disabled={!isResearchCompleted}>
        <StanceSummary summary={stance.summary} />
      </Summary>
      <div className="d-flex gap-2 mt-auto">
        <Button
          variant={isResearchCompleted ? 'outline-dark' : 'outline-secondary'}
          size="sm"
          disabled={!isResearchCompleted}
          onClick={() => {
            if (isResearchCompleted) {
              onInfo(candidate, contest, stance);
            }
          }}
        >
          Info
        </Button>
      </div>
    </Card>
  );
}
