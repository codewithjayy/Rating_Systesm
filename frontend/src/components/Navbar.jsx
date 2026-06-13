import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

const Navbar = () => {

  const navigate = useNavigate();

  const {
    role,
    logout,
  } = useContext(AuthContext);

  const handleLogout = () => {

    logout();

    navigate("/login");
  };

return (
  <nav
    style={{
      backgroundColor: "#1f2937",
      height: "50px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 40px",
      boxShadow:
        "0 2px 10px rgba(0,0,0,0.08)",
    }}
  >

    <div>

      <h2
        style={{
          color: "#ffffff",
          margin: 0,
          fontWeight: "600",
          letterSpacing: "0.5px",
        }}
      >
        Store Rating App
      </h2>

    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
      }}
    >

      <span
        style={{
          color: "#d1d5db",
          fontSize: "12px",
          fontWeight: "500",
        }}
      >
        Role :
        <span
          style={{
            color: "#ffffff",
            marginLeft: "6px",
          }}
        >
          {role}
        </span>
      </span>

      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#dc2626",
          color: "#ffffff",
          border: "none",
          padding: "3px 8px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",
          transition: "0.2s",
        }}
      >
        Logout
      </button>

    </div>

  </nav>
);
};

export default Navbar;