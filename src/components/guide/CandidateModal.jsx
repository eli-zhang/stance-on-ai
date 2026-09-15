import { Modal, Badge } from 'react-bootstrap';
import SourceList from '../stances/SourceList';
import StanceSummary from '../stances/StanceSummary';

export default function CandidateModal({ show, onHide, candidate, contest, stance }) {
  if (!candidate) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered scrollable>
      <Modal.Header closeButton>
        <Modal.Title>{candidate.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {contest && (
          <p className="text-muted mb-2">{contest.title}</p>
        )}
        <div className="d-flex gap-2 mb-3 flex-wrap">
          {candidate.incumbent && <Badge bg="secondary">Incumbent</Badge>}
          {candidate.party && <Badge bg="light" text="dark">{candidate.party}</Badge>}
          {candidate.ballotDesignation && (
            <Badge bg="light" text="dark">{candidate.ballotDesignation}</Badge>
          )}
        </div>
        {stance && (
          <>
            <div className="mt-3 mb-3">
              <StanceSummary summary={stance.summary} />
            </div>
            {stance.topics?.map((topic, i) => (
              <div key={topic.topic || i} className="mb-3">
                <p className="small mb-1">{topic.evidence}</p>
                <SourceList sources={topic.sources} />
              </div>
            ))}
            {stance.lastResearched && (
              <p className="text-muted small mb-0">
                Last researched: {stance.lastResearched}
                {stance.researchStatus && ` · Status: ${stance.researchStatus}`}
              </p>
            )}
          </>
        )}
      </Modal.Body>
    </Modal>
  );
}
