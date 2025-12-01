const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card pizza-card">
      <img src={img} className="card-img-top" alt={name} />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center">Pizza {name}</h5>

        <p className="text-muted mb-1 text-center">Ingredientes:</p>
        <p className="small text-muted text-center">
          <span className="me-1">🔸</span>
          {ingredients.join(", ")}
        </p>

        <hr />

        <h5 className="text-center mb-3">
          Precio:{" "}
          <span className="fw-bold">
            ${price.toLocaleString("es-CL")}
          </span>
        </h5>

        <div className="mt-auto d-flex justify-content-between">
          <button className="btn btn-outline-dark btn-sm">Ver Más 👀</button>
          <button className="btn btn-dark btn-sm">Añadir 🛒</button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
