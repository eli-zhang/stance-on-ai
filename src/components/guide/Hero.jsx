import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import { getElection } from '../../data';

const HeroSection = styled.header`
  background: rgb(245, 240, 232);
  color: #454545;
  padding: 3.5rem 0px 2rem 0px
`;

const Title = styled.h1`
  font-family: 'Prata', serif;
  font-size: 3.5rem;
  font-weight: 400;
  margin-bottom: 1rem;
`;

const Lead = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.92;
`;

export default function Hero() {
  const election = getElection();

  return (
    <HeroSection id="top">
      <Container>
        <Title>Stance on AI</Title>
        <Lead><i>
          Info on each candidate's stance on AI, specific to San Francisco. Last updated September 25th, 2026!
        </i></Lead>
      </Container>
    </HeroSection>
  );
}
