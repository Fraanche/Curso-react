import { useState } from "react";

const ItemCount = ({ stock, initial, onAdd }) => {
  const [quantity, setQuantity] = useState(initial);

  const increment = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div style={styles.counter}>
      <div style={styles.controls}>
        <button style={styles.button} onClick={decrement}>
          -
        </button>
        <h4 style={styles.number}>{quantity}</h4>
        <button style={styles.button} onClick={increment}>
          +
        </button>
      </div>
      <button
        style={styles.addButton}
        onClick={() => onAdd(quantity)}
        disabled={!stock}
      >
        Agregar al carrito
      </button>
    </div>
  );
};

const styles = {
  counter: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  controls: { display: "flex", alignItems: "center", gap: "15px" },
  button: { padding: "5px 10px", cursor: "pointer" },
  number: { margin: "0 10px" },
  addButton: {
    padding: "10px 15px",
    backgroundColor: "#f1c40f",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ItemCount;
