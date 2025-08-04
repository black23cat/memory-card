export function MainMenu({ handleClick }) {
  return (
    <div className="main-menu-button">
      <button
        className="difficulty-btn"
        value="easy"
        onClick={(e) => handleClick(e.target.value)}
      >
        Easy (6 Cards)
      </button>
      <button
        className="difficulty-btn"
        value="medium"
        onClick={(e) => handleClick(e.target.value)}
      >
        Medium (10 Cards)
      </button>
      <button
        className="difficulty-btn"
        value="hard"
        onClick={(e) => handleClick(e.target.value)}
      >
        Hard (16 Cards)
      </button>
    </div>
  );
}
