import { useState, useEffect } from 'react';
import { default as shuffle } from './script/yates-shuffle';
import numberGenerator from './script/number-generator.js';
import { MainMenu } from './components/MainMenu';
import { CardWrapper } from './components/Card';

export default function App() {
  const [cardData, setCardData] = useState([]);
  const [difficulty, setDifficulty] = useState('');
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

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

  function handleCardClick(e, id) {
    let gameOverStatus;
    e.currentTarget.blur();
    const newData = cardData.map((data) => {
      if (data.id === id && data.clickCount === 1) {
        gameOverStatus = true;
      } else if (data.id === id) {
        return {
          ...data,
          clickCount: data.clickCount + 1,
        };
      } else {
        return data;
      }
    });
    if (gameOverStatus) {
      setGameOver(gameOverStatus);
    } else {
      setCardData(newData);
      updateScore();
    }
  }

  function handleCardKeyPress(e, id) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(e, id);
    }
  }

  function updateScore() {
    const score = currentScore + 1;
    if (!gameOver) {
      setCurrentScore(score);
    } else if (gameOver) {
      setCurrentScore(0);
    }
    if (highScore < score) {
      setHighScore(score);
    }
  }

  function resetCardClickCount() {
    const newCardData = cardData.map((data) => {
      return { ...data, clickCount: 0 };
    });
    setCardData(newCardData);
  }

  function resetGame() {
    resetCardClickCount();
    setDifficulty('');
    setCurrentScore(0);
    setGameOver(false);
  }

  function restartGame() {
    resetCardClickCount();
    setGameOver(false);
    setCurrentScore(0);
  }

  let cardCount;
  if (difficulty === 'easy') {
    cardCount = 6;
  } else if (difficulty === 'medium') {
    cardCount = 10;
  } else if (difficulty === 'hard') {
    cardCount = 16;
  }

  const backToMenuBtn = <button onClick={resetGame}>Back To Menu</button>;
  return (
    <>
      <header>
        <h1>Rick And Morty Memory Game</h1>
        <div className="score-wrapper">
          <p>Score : {currentScore}</p>
          <p>Best Score : {highScore} </p>
        </div>
      </header>
      <main>
        {gameOver && (
          <div className="game-over">
            <p>Game Over</p>
            {backToMenuBtn}
            <button onClick={restartGame}>Restart Game</button>
          </div>
        )}
        {difficulty === '' && !gameOver && (
          <div className="main-menu">
            <h2>Difficulty : </h2>
            <MainMenu handleClick={handleMenuButton} />
          </div>
        )}
        {difficulty !== '' && !gameOver && (
          <>
            {backToMenuBtn}
            <CardWrapper
              cardData={shuffle(cardData).slice(0, cardCount)}
              cardOnClick={handleCardClick}
              cardOnKeyDown={handleCardKeyPress}
            />
          </>
        )}
      </main>
    </>
  );
}
