import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();
  const getLinkStyle = (path) => {
    return location.pathname === path
        ? styles.activeLink
        : styles.link;
    };
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };


  return (
    <nav style={styles.navbar}>

      <h2 style={styles.logo}>
        AI Resume Builder
      </h2>

      <div style={styles.links}>

        <span
            style={getLinkStyle("/home")}
            onClick={() => navigate("/home")}
            >
            Home
        </span>

        <span
            style={getLinkStyle("/about")}
            onClick={() => navigate("/about")}
            >
            About
        </span>

        <span
            style={getLinkStyle("/features")}
            onClick={() => navigate("/features")}
            >
        Features
        </span>

        <span
            style={getLinkStyle("/history")}
            onClick={() => navigate("/history")}
            >
            History
        </span>

        <button
          style={styles.logout}
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

const styles = {

  navbar: {
    background: "#1e3a8a",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
  },

  logo: {
    margin: 0,
  },

  links: {
    display: "flex",
    gap: "25px",
    alignItems: "center",
  },

  link: {
    cursor: "pointer",
    fontWeight: "500",
  },
  activeLink: {
  cursor: "pointer",
  fontWeight: "bold",
  borderBottom: "2px solid white",
  paddingBottom: "4px",
},

  logout: {
    background: "white",
    color: "#1e3a8a",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }

};

export default Navbar;