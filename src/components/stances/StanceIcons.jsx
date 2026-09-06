import styled from 'styled-components';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { getGlossary } from '../../data';

const ICON_MAP = {
  public_ai_statement: { symbol: 'AI', color: '#2d6a4f' },
  supports_regulation: { symbol: 'R', color: '#40916c' },
  supports_transparency: { symbol: 'T', color: '#52b788' },
  tech_industry_aligned: { symbol: 'Tech', color: '#6c757d' },
  incumbent: { symbol: 'Inc', color: '#495057' },
  no_public_ai_statement: { symbol: '?', color: '#adb5bd' },
  research_pending: { symbol: 'pending', color: '#cc9944' },
};

const IconBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.75rem;
  height: 1.75rem;
  padding: 0 0.35rem;
  border-radius: 4px;
  background: ${(p) => p.$color}18;
  color: ${(p) => p.$color};
  border: 1px solid ${(p) => p.$color}40;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.02em;
`;

const IconRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

export default function StanceIcons({ indicators = [] }) {
  const glossary = getGlossary();
  const glossaryMap = Object.fromEntries(glossary.map((g) => [g.id, g]));

  const visible = indicators.filter((id) => ICON_MAP[id]);

  if (visible.length === 0) {
    return (
      <IconRow>
        <OverlayTrigger
          overlay={<Tooltip>No stance indicators</Tooltip>}
          placement="top"
        >
          <IconBadge $color="#adb5bd">?</IconBadge>
        </OverlayTrigger>
      </IconRow>
    );
  }

  return (
    <IconRow>
      {visible.map((id) => {
        const icon = ICON_MAP[id];
        const entry = glossaryMap[id];
        return (
          <OverlayTrigger
            key={id}
            overlay={
              <Tooltip>
                <strong>{entry?.label || id}</strong>
                {entry?.description && (
                  <>
                    <br />
                    {entry.description}
                  </>
                )}
              </Tooltip>
            }
            placement="top"
          >
            <IconBadge $color={icon.color}>{icon.symbol}</IconBadge>
          </OverlayTrigger>
        );
      })}
    </IconRow>
  );
}
