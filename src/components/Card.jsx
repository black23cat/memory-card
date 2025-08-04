export function CardWrapper({ cardData, cardOnClick, cardOnKeyDown }) {
  return (
    <div className="card-wrapper">
      {cardData.map((data) => {
        return (
          <Card
            key={data.id}
            id={data.id}
            img={data.image}
            name={data.name}
            onClick={cardOnClick}
            onKeyDown={cardOnKeyDown}
          />
        );
      })}
    </div>
  );
}

function Card({ id, img, name, onClick, onKeyDown }) {
  return (
    <div
      className="card"
      role="button"
      tabIndex={0}
      onClick={(e) => onClick(e, id)}
      onKeyDown={(e) => {
        onKeyDown(e, id);
      }}
    >
      <img src={img} alt="" />
      <p>{name}</p>
    </div>
  );
}
