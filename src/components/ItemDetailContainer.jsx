import { useState, useEffect } from "react";
import ItemDetail from "./ItemDetail";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { itemId } = useParams();
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    const docRef = doc(db, "products", itemId);

    getDoc(docRef)
      .then((docSnap) => {
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No such document!");
        }
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) return <h2>Cargando detalle del producto...</h2>;
  if (!product) return <h2>El producto no existe.</h2>;

  return (
    <div>
      <ItemDetail {...product} addItem={addItem} />
    </div>
  );
};

export default ItemDetailContainer;
