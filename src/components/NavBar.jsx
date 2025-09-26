import CartWidget from "./CartWidget";
import logo from "../assets/logo.png";
import { NavLink, Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav style={styles.nav}>
      <Link to="/">
        <img
          src={logo}
          alt="Logo Apiarios El Toti"
          style={{ height: "40px" }}
        />
      </Link>

      <div style={styles.links}>
        <NavLink
          to={`/category/miel`}
          style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
        >
          Miel
        </NavLink>
      </div>

      <CartWidget />
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: "#f1c40f",
    padding: "10px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  links: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    color: "#3e2723",
    fontWeight: "bold",
    fontSize: "1.1em",
  },
  activeLink: {
    textDecoration: "underline",
    color: "#000",
    fontWeight: "bold",
    fontSize: "1.1em",
  },
};
