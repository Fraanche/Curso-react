import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import CartItem from "./CartItem"; // Importamos el nuevo componente

const Cart = () => {
  const { cart, clearCart, totalPrice, removeItem } = useCart();

  if (cart.length === 0) {
    return (
      <div style={styles.emptyCart}>
        <h1>No hay items en el carrito</h1>
        <Link to="/" style={styles.link}>
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.cartContainer}>
      <h1 style={styles.title}>Tu Carrito</h1>
      {cart.map((item) => (
        <CartItem key={item.id} item={item} removeItem={removeItem} />
      ))}
      <div style={styles.summary}>
        <h2>Total: ${totalPrice}</h2>
        <button onClick={clearCart} style={styles.actionButton}>
          Vaciar Carrito
        </button>
        <Link
          to="/checkout"
          style={{
            ...styles.actionButton,
            backgroundColor: "#28a745",
            color: "white",
            textDecoration: "none",
          }}
        >
          Finalizar Compra
        </Link>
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
  cartContainer: { padding: "20px" },
  title: { textAlign: "center", marginBottom: "20px" },
  summary: { textAlign: "right", marginTop: "30px" },
  actionButton: {
    marginLeft: "10px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Cart;
