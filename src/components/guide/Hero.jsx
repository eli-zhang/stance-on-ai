import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import { getElection } from '../../data';

const HeroSection = styled.section`
  background: rgb(245, 240, 232);
  color: #454545;
  padding: 3.5rem 0 3rem;
`;

const Title = styled.h1`
  font-family: 'Prata', serif;
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 400;
  margin-bottom: 1rem;
`;

const Lead = styled.p`
  font-size: 1.125rem;
  max-width: 42rem;
  line-height: 1.6;
  opacity: 0.92;
`;

const Meta = styled.p`
  font-size: 0.875rem;
  opacity: 0.75;
  margin-top: 1.5rem;
  margin-bottom: 0;
`;

const Link = styled.a`
  color: #553333;
`

export default function Hero() {
  const election = getElection();

  return (
    <HeroSection id="top">
      <Container>
        <Title>Stance on AI</Title>
        <Lead>
          If you care about how your elected officials treat AI, you can use this information to decide who to vote for.
        </Lead>
        <Meta>
          <Link href={election.link} target="_blank" rel="noopener noreferrer">{election.name}</Link> · Roster as of {election.rosterAsOf}
        </Meta>
      </Container>
    </HeroSection>
  );
}
