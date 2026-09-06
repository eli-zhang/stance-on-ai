import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import region from '../../data/region.json';

const FooterWrap = styled.footer`
  background: #f4f4f0;
  border-top: 1px solid #ddd;
  padding: 2rem 0;
  margin-top: 3rem;
  font-size: 0.875rem;
  color: #555;
`;

export default function Footer() {
  return (
    <FooterWrap>
      <Container>
        <p className="mb-2">
          <strong>Nonpartisan voter guide.</strong> This site does not endorse candidates.
        </p>
        <p className="mb-0">
          Official election info:{' '}
          <a href={region.officialElectionsUrl} target="_blank" rel="noreferrer">
            SF Department of Elections
          </a>
          {' · '}
          <a href={region.futureElectionsUrl} target="_blank" rel="noreferrer">
            SF.gov future elections
          </a>
        </p>
      </Container>
    </FooterWrap>
  );
}
