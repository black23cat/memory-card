export function CardWrapper({ cardData, cardOnClick, cardOnKeyDown }) {
  console.log(cardData);
  return (
    <main>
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
    </main>
  );
}

function Card({ id, img, name, onClick, onKeyDown }) {
  return (
    <div
      className="card"
      role="button"
      tabIndex={0}
      onClick={() => onClick(id)}
      onKeyDown={(e) => {
        onKeyDown(e, id);
      }}
    >
      <img src={img} alt="" />
      <h3>{name}</h3>
    </div>
  );
}
