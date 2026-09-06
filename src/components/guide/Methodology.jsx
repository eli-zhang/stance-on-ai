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
        <Heading>How we research AI policy stances</Heading>
        {researchStatus === 'partial' && (
          <Alert variant="warning">
            Research is in progress. Candidates are annotated with &ldquo;pending&rdquo; if we haven't looked into them yet. 
          </Alert>
        )}
        <p>
          Our official roster is from the latest candidate info at <a href="https://www.sf.gov/candidates-november-3-2026-general-election" target="_blank" rel="noreferrer">SF.gov</a>. For every candidate, we do an initial search for public statements (note that we <b>do use AI</b> to locate an initial list of sources). Then, we manually review all sources and summarize the info that is available.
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
