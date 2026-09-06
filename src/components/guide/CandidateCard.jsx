import styled from 'styled-components';
import { Badge, Button } from 'react-bootstrap';
import StanceIcons from '../stances/StanceIcons';
import { getStance } from '../../data';

const Card = styled.div`
  border: 1px solid ${(p) => (p.$selected ? '#1a1a2e' : '#e0e0dc')};
  border-radius: 8px;
  padding: 1rem;
  background: ${(p) => (p.$selected ? '#f8f8f6' : '#fff')};
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Name = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
`;

const Summary = styled.p`
  font-size: 0.8125rem;
  color: #555;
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

  // TODO: remove if we don't end up using this
  if (candidate.isPlaceholder) {
    return (
      <Card>
        <Name className="text-muted">{candidate.name}</Name>
        <Summary>Filing deadline has not passed; roster may change.</Summary>
      </Card>
    );
  }

  return (
    <Card>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <Name>{candidate.name}</Name>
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
      <StanceIcons indicators={stance.indicators} />
      <Summary>
        {stance.summary}
      </Summary>
      <div className="d-flex gap-2 mt-auto">
        <Button variant="outline-dark" size="sm" onClick={() => onInfo(candidate, contest, stance)}>
          Info
        </Button>
      </div>
    </Card>
  );
}
