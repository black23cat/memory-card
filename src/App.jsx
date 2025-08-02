import { useState } from 'react';
import { MainMenu } from './components/MainMenu';
export default function App() {
  const [difficulty, setDifficulty] = useState('');

  function handleMenuButton(value) {
    setDifficulty(value);
  }
  return (
    <>
      <header>
        <h1>Memory Card Game</h1>
      </header>
      {difficulty === '' && (
        <>
          <p>Difficulty : </p>
          <MainMenu handleClick={handleMenuButton} />
        </>
      )}
    </>
  );
}
