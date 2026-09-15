import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 1.25rem;
`;

const NumberCircle = styled.div`
  width: 44px;
  height: 44px;
  min-width: 44px;
  border-radius: 9999px;
  background-color: #b77f7fff;
  color: #f9f9f9;
  font-family: 'Prata', serif;
  font-weight: 700;
  font-size: 1.25rem;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 1rem;
  padding-top: 0.2em;
`;

const Heading = styled.h2`
  font-family: 'Newsreader', serif;
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
  padding-top: 0.2em;
  color: #4b4b4bff;
`;

export default function SectionTitle({ number, children }) {
  return (
    <Wrapper>
      <NumberCircle>{number}</NumberCircle>
      <Heading>{children}</Heading>
    </Wrapper>
  );
}
