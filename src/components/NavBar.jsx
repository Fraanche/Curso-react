import CartWidget from "./CartWidget";
import logo from "../assets/logo.png";

export default function NavBar() {
  return (
    <nav
      style={{
        backgroundColor: "#f1c40f",
        padding: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <img
          src={logo}
          alt="Logo Apiarios El Toti"
          style={{ height: "40px" }}
        />
      </div>

      <div style={{ display: "flex", gap: "15px" }}>
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Contacto</a>
      </div>

      <CartWidget />
    </nav>
  );
}
