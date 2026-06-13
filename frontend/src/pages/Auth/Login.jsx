import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { login } =
    useContext(AuthContext);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = await loginUser({
        email,
        password,
      });

      login(
        data.token,
        data.role
      );

      if (data.role === "ADMIN") {
        navigate("/admin/dashboard");
      }

      else if (
        data.role === "OWNER"
      ) {
        navigate(
          "/owner/dashboard"
        );
      }

      else {
        navigate("/stores");
      }

    } catch (error) {

      alert(
        error.response?.data?.message
        || "Login Failed"
      );
    }
  };

return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f4f6f8",
    }}
  >

    <div
      style={{
        width: "400px",
        background: "#fff",
        padding: "40px",
        borderRadius: "16px",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.08)",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        Welcome Back
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "30px",
        }}
      >
        Login to Store Rating App
      </p>

      <form
        onSubmit={handleSubmit}
      >

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border:
              "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border:
              "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background:
              "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          Login
        </button>
<div
  style={{
    textAlign: "center",
    marginTop: "20px",
  }}
>
  <span
    style={{
      color: "#666",
    }}
  >
    Don't have an account?
  </span>

  <button
    type="button"
    onClick={() =>
      navigate("/register")
    }
    style={{
      background: "none",
      border: "none",
      color: "#2563eb",
      cursor: "pointer",
      fontWeight: "600",
      marginLeft: "5px",
    }}
  >
    Create Account
  </button>
</div>
      </form>

    </div>

  </div>

  
);
};

export default Login;