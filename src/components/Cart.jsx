import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, clearCart, totalPrice, removeItem, addItem, decreaseItem } =
    useCart();

  if (cart.length === 0) {
    return (
      <div style={styles.emptyCart}>
        <h1>Tu carrito está vacío</h1>
        <Link to="/" style={styles.link}>
          Descubrir Productos
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.cartContainer}>
      <h1 style={styles.title}>Resumen de tu Compra</h1>
      {cart.map((product) => (
        <div key={product.id} style={styles.cartItem}>
          <img src={product.img} alt={product.name} style={styles.itemImage} />
          <div style={styles.itemDetails}>
            <h3>{product.name}</h3>

            <div style={styles.quantityControl}>
              <button
                style={styles.controlButton}
                onClick={() => decreaseItem(product.id)}
              >
                -
              </button>
              <span>{product.quantity}</span>
              <button
                style={styles.controlButton}
                onClick={() => addItem(product, 1)}
              >
                +
              </button>
            </div>
            <p>Precio por unidad: ${product.price}</p>
            <h4>Subtotal: ${product.price * product.quantity}</h4>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            style={styles.removeButton}
          >
            Eliminar Item
          </button>
        </div>
      ))}
      <div style={styles.summary}>
        <h2>Total del Carrito: ${totalPrice}</h2>
        <button
          onClick={clearCart}
          style={{ ...styles.actionButton, backgroundColor: "#6c757d" }}
        >
          Vaciar Carrito
        </button>
        <button style={{ ...styles.actionButton, backgroundColor: "#28a745" }}>
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};

const styles = {
  emptyCart: { textAlign: "center", marginTop: "50px" },
  link: {
    textDecoration: "none",
    backgroundColor: "#f1c40f",
    color: "#3e2723",
    padding: "10px 20px",
    borderRadius: "5px",
    fontWeight: "bold",
  },
  cartContainer: { padding: "20px", maxWidth: "800px", margin: "auto" },
  title: { textAlign: "center", marginBottom: "20px" },
  cartItem: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
    borderBottom: "1px solid #ccc",
    paddingBottom: "10px",
  },
  itemImage: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    marginRight: "20px",
    borderRadius: "8px",
  },
  itemDetails: { flex: 1 },
  quantityControl: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    margin: "10px 0",
  },
  controlButton: {
    padding: "5px 10px",
    cursor: "pointer",
    border: "1px solid #ccc",
    backgroundColor: "#f8f9fa",
  },
  removeButton: {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  summary: {
    textAlign: "right",
    marginTop: "30px",
    borderTop: "2px solid #333",
    paddingTop: "20px",
  },
  actionButton: {
    marginLeft: "10px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    color: "white",
  },
};

export default Cart;
