import styled from 'styled-components';

const Bullet = styled.span`
  color: ${(p) => p.$color};
  font-weight: 700;
  line-height: 1;
  user-select: none;
`;

const Item = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  margin-bottom: 0.35rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const ItemText = styled.span`
  flex: 1;
`;

function SentimentIndicator({ sentiment }) {
  switch (sentiment) {
    case 'positive':
      return <Bullet $color="#2e7d32">●</Bullet>;
    case 'neutral':
      return <Bullet $color="#8a5a36">●</Bullet>;
    case 'negative':
      return <Bullet $color="#d32f2f">●</Bullet>;
    case 'negative_positive':
      return (
        <span style={{ whiteSpace: 'nowrap' }}>
          <Bullet $color="#d32f2f">●</Bullet>/<Bullet $color="#2e7d32">●</Bullet>
        </span>
      );
    case 'neutral_positive':
      return (
        <span style={{ whiteSpace: 'nowrap' }}>
          <Bullet $color="#8a5a36">●</Bullet> to <Bullet $color="#2e7d32">●</Bullet>
        </span>
      );
    default:
      return null;
  }
}

export default function StanceSummary({ summary }) {
  if (!summary) return null;

  if (typeof summary === 'string') {
    return <div>{summary}</div>;
  }

  if (Array.isArray(summary)) {
    return (
      <div>
        {summary.map((item, index) => {
          if (typeof item === 'string') {
            return (
              <Item key={index}>
                <ItemText>{item}</ItemText>
              </Item>
            );
          }
          return (
            <Item key={index}>
              {item.sentiment && <SentimentIndicator sentiment={item.sentiment} />}
              <ItemText>{item.text}</ItemText>
            </Item>
          );
        })}
      </div>
    );
  }

  return null;
}
