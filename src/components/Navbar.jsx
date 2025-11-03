import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";
import styles from "./Navbar.module.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    console.log("User logged out");
    navigate("/auth");
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
      <div className={styles.navRight}>
        <button className={styles.logoutButton} onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
