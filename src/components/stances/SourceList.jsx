import styled from 'styled-components';

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
`;

const Item = styled.li`
  margin-bottom: 0.35rem;

  a {
    color: #1a1a2e;
  }
`;

export default function SourceList({ sources = [] }) {
  if (!sources.length) return null;

  return (
    <List>
      {sources.map((source, i) => (
        <Item key={`${source.url}-${i}`}>
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.label}
          </a>
          {source.accessed && (
            <span className="text-muted"> (accessed {source.accessed})</span>
          )}
        </Item>
      ))}
    </List>
  );
}
