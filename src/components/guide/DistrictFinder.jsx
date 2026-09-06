import styled from 'styled-components';
import { Container, Form } from 'react-bootstrap';
import { getRegion } from '../../data';

const Section = styled.section`
  padding: 2.5rem 0;
  background: #fafaf8;
  border-bottom: 1px solid #e8e8e4;
`;

const Heading = styled.h2`
  font-family: 'Georgia', serif;
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
`;

const HelpText = styled.p`
  color: #555;
  margin-bottom: 1.25rem;
  max-width: 36rem;
`;

const Link = styled.a`
  color: #553333;
`

export default function DistrictFinder({ district, onDistrictChange }) {
  const region = getRegion();
  const options = Array.from({ length: region.supervisorDistricts }, (_, i) => i + 1);

  return (
    <Section id="district">
      <Container>
        <Heading>Find your district</Heading>
        <HelpText>
          {region.name} has {region.supervisorDistricts} supervisor districts.
          Filter to your district to only see relevant candidates.

          You can find your district <Link href="https://sfelections.org/tools/districts_lookup/" target="_blank" rel="noopener noreferrer">here</Link>.
        </HelpText>
        <Form.Select
          style={{ maxWidth: '20rem' }}
          value={district || ''}
          onChange={(e) => onDistrictChange(e.target.value)}
          aria-label="Supervisor district"
        >
          <option value="">All districts</option>
          {options.map((d) => (
            <option key={d} value={d}>
              District {d}
            </option>
          ))}
        </Form.Select>
      </Container>
    </Section>
  );
}
