import styled from 'styled-components';

const List = styled.ul`
  list-style-type: disc;
  padding-left: 1.25rem;
  margin: 0.4rem 0 0;
  font-size: 0.875rem;
`;

const Item = styled.li`
  margin-bottom: 0.35rem;
  line-height: 1.45;
  overflow-wrap: break-word;
  word-break: break-all;

  a {
    color: #1a1a2e;
    text-decoration: underline;
    text-underline-offset: 2px;
    transition: color 0.15s ease;

    &:hover {
      color: #b77f7f;
    }
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

function formatSourceLabel(source) {
  if (source && typeof source === 'object' && source.label) {
    return source.label;
  }
  const url = typeof source === 'string' ? source : source?.url;
  if (!url) return 'Source link';
  try {
    const parsed = new URL(url);
    const domain = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/$/, '') : '';
    const full = `${domain}${path}`;
    return full.length > 55 ? `${full.slice(0, 52)}...` : full;
  } catch (e) {
    return url.replace(/^https?:\/\/(www\.)?/, '');
  }
}

export default function SourceList({ sources = [] }) {
  if (!sources || !sources.length) return null;

  return (
    <List>
      {sources.map((source, i) => {
        const url = typeof source === 'string' ? source : source?.url;
        if (!url) return null;
        const label = formatSourceLabel(source);

        return (
          <Item key={`${url}-${i}`}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </Item>
        );
      })}
    </List>
  );
}

