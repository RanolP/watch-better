import { createSignal } from 'solid-js';
import { styled } from '@pigment-css/react';

const Container = styled.div`
  width: 350px;
  padding: 16px;
  background: white;
`;

const Title = styled.h1`
  font-size: 24px;
  margin: 0 0 16px 0;
  color: #333;
`;

const Button = styled.button`
  padding: 8px 16px;
  background: #065fd4;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #0553b8;
  }
`;

function App() {
  const [count, setCount] = createSignal(0);

  return (
    <Container>
      <Title>Watch Better</Title>
      <p>Extension is ready!</p>
      <Button onClick={() => setCount(count() + 1)}>
        Clicked {count()} times
      </Button>
    </Container>
  );
}

export default App;