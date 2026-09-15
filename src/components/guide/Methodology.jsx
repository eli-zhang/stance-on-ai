import styled from 'styled-components';
import { Container, Alert } from 'react-bootstrap';

const Section = styled.section`
  padding: 2.5rem 0;
  background: #fff;
  border-top: 1px solid #e8e8e4;
`;

const Heading = styled.h2`
  font-family: 'Georgia', serif;
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
`;

export default function Methodology({ researchStatus }) {
  return (
    <Section id="methodology">
      <Container>
        <Heading>How we do research</Heading>
        {researchStatus === 'partial' && (
          <Alert variant="warning">
            Research is in progress. Candidates are grayed out if we haven't looked into them yet.
          </Alert>
        )}
        <p>
          Our official roster is from the latest candidate info at <a href="https://www.sf.gov/candidates-november-3-2026-general-election" target="_blank" rel="noreferrer">SF.gov</a> and the <a href="https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/cert-list-candidates.pdf" target="_blank" rel="noreferrer">official California candidate list</a>.
          <br /><br />
          For every candidate, we do an initial search for campaign websites, news articles, public statements, social media posts, and other sources. Then, we manually read through all sources and summarize the info we find.
          <br /><br />
          This guide is nonpartisan and does not endorse candidates.
        </p>
        <p className="mb-0 text-muted small">
          Election structure sourced from{' '}
          <a href="https://www.sf.gov/future" target="_blank" rel="noreferrer">
            SF.gov future elections
          </a>
          . Candidate rosters from{' '}
          <a
            href="https://www.sf.gov/candidates-november-3-2026-general-election"
            target="_blank"
            rel="noreferrer"
          >
            SF.gov qualified candidates
          </a>
          .
        </p>
      </Container>
    </Section>
  );
}
