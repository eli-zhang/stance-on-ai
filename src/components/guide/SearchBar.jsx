import styled from 'styled-components';
import { Container, Form } from 'react-bootstrap';

const Section = styled.section`
  padding: 2rem 0;
  background: #fff;
  border-bottom: 1px solid #e8e8e4;
`;

const Heading = styled.h2`
  font-family: 'Newsreader', serif;
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
`;

export default function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <Section id="search">
      <Container>
        <Heading>Search all candidates</Heading>
        <Form.Control
          type="search"
          placeholder="Search by candidate, office, or stance…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ maxWidth: '28rem' }}
          aria-label="Search candidates"
        />
      </Container>
    </Section>
  );
}
