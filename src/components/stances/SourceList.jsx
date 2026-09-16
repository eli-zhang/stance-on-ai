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

export default function SourceList({ sources = [] }) {
  if (!sources.length) return null;

  return (
    <List>
      {sources.map((source, i) => (
        <Item key={`${source.url}-${i}`}>
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.label}
          </a>
        </Item>
      ))}
    </List>
  );
}

