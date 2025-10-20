import ItemCount from "./ItemCount";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ItemDetail = ({ id, name, img, category, description, price, stock }) => {
  const [quantityAdded, setQuantityAdded] = useState(0);

  const { addItem } = useCart();

  const handleOnAdd = (quantity) => {
    setQuantityAdded(quantity);
    const item = { id, name, price, img };
    addItem(item, quantity);
  };

  return (
    <article style={styles.card}>
      <header>
        <h2 style={styles.title}>{name}</h2>
      </header>
      <picture>
        <img src={img} alt={name} style={styles.image} />
      </picture>
      <section style={styles.info}>
        <p>Categoría: {category}</p>
        <p>Descripción: {description}</p>
        <h3>Precio: ${price}</h3>
      </section>
      <footer>
        {quantityAdded > 0 ? (
          <Link to="/cart" style={styles.link}>
            Terminar compra
          </Link>
        ) : (
          <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
        )}
      </footer>
    </article>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    maxWidth: "500px",
    margin: "auto",
  },
  title: { fontSize: "1.5em" },
  image: { maxWidth: "100%", borderRadius: "4px" },
  info: { textAlign: "left", margin: "20px 0" },
  link: {
    display: "inline-block",
    marginTop: "15px",
    textDecoration: "none",
    backgroundColor: "#28a745",
    color: "white",
    padding: "10px 15px",
    borderRadius: "4px",
  },
};

export default ItemDetail;
