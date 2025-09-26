import ItemCount from "./ItemCount";

const ItemDetail = ({ id, name, img, category, description, price, stock }) => {
  const handleOnAdd = (quantity) => {
    console.log(`Se agregaron ${quantity} unidades`);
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
        <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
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
};

export default ItemDetail;
