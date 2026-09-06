import { Modal, Badge } from 'react-bootstrap';
import StanceIcons from '../stances/StanceIcons';
import SourceList from '../stances/SourceList';

const TOPIC_LABELS = {
  government_ai_use: 'Government use of AI',
  ai_regulation: 'AI regulation',
};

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
            <StanceIcons indicators={stance.indicators} />
            <p className="mt-3">{stance.summary}</p>
            {stance.topics?.map((topic) => (
              <div key={topic.topic} className="mb-3">
                <h6>{TOPIC_LABELS[topic.topic] || topic.topic}</h6>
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
