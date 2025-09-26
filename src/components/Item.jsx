import { Link } from "react-router-dom";

const Item = ({ id, name, img, price, stock }) => {
  return (
    <article style={styles.card}>
      <header>
        <h2 style={styles.title}>{name}</h2>
      </header>
      <picture>
        <img src={img} alt={name} style={styles.image} />
      </picture>
      <section>
        <p>Precio: ${price}</p>
        <p>Stock disponible: {stock}</p>
      </section>
      <footer style={styles.footer}>
        <Link to={`/item/${id}`} style={styles.link}>
          Ver Detalle
        </Link>
      </footer>
    </article>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    width: "300px",
    textAlign: "center",
  },
  title: { fontSize: "1.2em", margin: "0 0 10px 0" },
  image: { maxWidth: "100%", height: "auto", borderRadius: "4px" },
  footer: { marginTop: "10px" },
  link: {
    textDecoration: "none",
    backgroundColor: "#3e2723",
    color: "white",
    padding: "8px 12px",
    borderRadius: "4px",
  },
};

export default Item;
