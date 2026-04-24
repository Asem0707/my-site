// src/Card.js
function Card({ name, description }) {
  return (
    <div className="card">
      <div className="card-icon">📦</div>
      <h3 className="card-title">{name}</h3>
      {description && <p className="card-description">{description}</p>}
      <button className="card-btn">Узнать больше →</button>
    </div>
  );
}

export default Card;