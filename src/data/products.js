import imgCuartoKilo from "../assets/CuartoKilo.jpeg";
import imgMedioKilo from "../assets/MedioKilo.jpeg";
import imgUnKilo from "../assets/UnKilo.jpeg";
import imgDosKilos from "../assets/DosKilos.jpeg";

const products = [
  {
    id: "1",
    name: "Frasco de miel de 1/4 kilo",
    price: 2700,
    category: "miel",
    img: imgCuartoKilo,
    stock: 100,
    description:
      "Miel de pura de un cuarto kilo, extraída de nuestras colmenas ubicadas en Cardales, Buenos Aires.",
  },
  {
    id: "2",
    name: "Frasco de miel de 1/2 kilo",
    price: 5200,
    category: "miel",
    img: imgMedioKilo,
    stock: 100,
    description:
      "Miel de pura de medio kilo, extraída de nuestras colmenas ubicadas en Cardales, Buenos Aires",
  },
  {
    id: "3",
    name: "Frasco de miel de 1 kilo",
    price: 10200,
    category: "miel",
    img: imgUnKilo,
    stock: 100,
    description:
      "Miel de pura de un kilo, extraída de nuestras colmenas ubicadas en Cardales, Buenos Aires",
  },
  {
    id: "4",
    name: "Frasco de miel de 2 kilos",
    price: 19800,
    category: "miel",
    img: imgDosKilos,
    stock: 50,
    description:
      "Miel de pura de dos kilo, extraída de nuestras colmenas ubicadas en Cardales, Buenos Aires",
  },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500);
  });
};

export const getProductById = (productId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((prod) => prod.id === productId));
    }, 500);
  });
};

export const getProductsByCategory = (category) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.filter((prod) => prod.category === category));
    }, 500);
  });
};
