import styled from 'styled-components';
import { Container, Alert } from 'react-bootstrap';

const Section = styled.section`
  padding: 2.5rem 0;
  background: #fff;
  border-top: 1px solid #e8e8e4;
`;

const Heading = styled.h2`
  font-family: 'Newsreader', serif;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
`;

const Link = styled.a`
  color: #553333;
`

export default function Methodology({ researchStatus }) {
  return (
    <Section id="methodology">
      <Container>
        <Heading>How we do research</Heading>
        <p>
          For every candidate, we do an initial search for campaign websites, news articles, public statements, social media posts, and other sources. Then, we manually read through all sources and summarize the info we find. To avoid bias from AI summaries, we do not use AI to generate written content.
          <br /><br />
          Our roster is from the latest candidate info at <a href="https://www.sf.gov/candidates-november-3-2026-general-election" target="_blank" rel="noreferrer">SF.gov</a> and the <a href="https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/cert-list-candidates.pdf" target="_blank" rel="noreferrer">official California candidate list</a>.
        </p>
      </Container>
    </Section>
  );
}
