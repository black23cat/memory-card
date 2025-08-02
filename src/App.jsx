import { useState, useEffect } from 'react';
import numberGenerator from './script/number-generator.js';
import { MainMenu } from './components/MainMenu';

export default function App() {
  const [cardData, setCardData] = useState([]);
  const [difficulty, setDifficulty] = useState('');

  useEffect(() => {
    const charactersId = numberGenerator(0, 30);

    fetch(`https://rickandmortyapi.com/api/character/${charactersId}`)
      .then((response) => response.json())
      .then((data) => {
        const charactersData = data.map((character) => {
          return {
            id: character.id,
            name: character.name,
            image: character.image,
            clickCount: 0,
          };
        });
        setCardData(charactersData);
      })
      .catch((err) => {
        throw new Error(`HTTP error! status: ${err.status}`);
      });
  }, []);

  function handleMenuButton(value) {
    setDifficulty(value);
  }

  console.log(cardData);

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
