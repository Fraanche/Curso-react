import { FaShoppingCart } from "react-icons/fa";

export default function CartWidget() {
  return (
    <div style={styles.cart}>
      <FaShoppingCart size={20} />
      <span style={styles.count}>0</span>
    </div>
  );
}

const styles = {
  cart: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  count: {
    backgroundColor: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
  },
};
