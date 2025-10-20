import { useState } from "react";
import { useCart } from "../context/CartContext";
import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  serverTimestamp,
  updateDoc,
  doc,
  writeBatch,
} from "firebase/firestore";
import CheckoutForm from "./CheckoutForm";
import { Link } from "react-router-dom";

const Checkout = () => {
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const { cart, totalPrice, clearCart } = useCart();

  const createOrder = async ({ name, phone, email }) => {
    setLoading(true);
    try {
      const order = {
        buyer: { name, phone, email },
        items: cart,
        total: totalPrice,
        date: serverTimestamp(),
      };

      const batch = writeBatch(db);
      const outOfStock = [];

      for (const item of cart) {
        const productRef = doc(db, "products", item.id);
        batch.update(productRef, { stock: item.stock - item.quantity });
      }

      const ordersRef = collection(db, "orders");
      const newOrderRef = await addDoc(ordersRef, order);

      await batch.commit();

      setOrderId(newOrderRef.id);
      clearCart();
    } catch (error) {
      console.error("Error creating order:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h1 style={{ textAlign: "center" }}>Se está generando su orden...</h1>
    );
  }

  if (orderId) {
    return (
      <div style={{ textAlign: "center" }}>
        <h1>¡Gracias por tu compra!</h1>
        <h2>
          El ID de su orden es: <strong>{orderId}</strong>
        </h2>
        <Link to="/" style={{ color: "blue" }}>
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Checkout</h1>
      <CheckoutForm onConfirm={createOrder} />
    </div>
  );
};

export default Checkout;
