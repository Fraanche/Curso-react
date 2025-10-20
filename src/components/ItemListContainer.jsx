import { useState, useEffect } from "react";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";

import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";

export default function ItemListContainer({ greeting }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);

    const productsRef = collection(db, "products");
    const q = categoryId
      ? query(productsRef, where("category", "==", categoryId))
      : productsRef;

    getDocs(q)
      .then((resp) => {
        const productsDB = resp.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsDB);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Cargando productos...</h2>;
  }

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>
        {categoryId ? `Categoría: ${categoryId}` : greeting}
      </h2>
      <ItemList products={products} />
    </div>
  );
}
