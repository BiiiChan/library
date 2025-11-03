import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  return (
    <nav
      style={{
        display: "flex",
        gap: 12,
        padding: 12,
        alignItems: "center",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Link to="/">Library</Link>
      <Link to="/">Books</Link>
      {user && user.role === "admin" && <Link to="/admin">Admin</Link>}
      {user && <Link to="/user">My Account</Link>}
      <div style={{ marginLeft: "auto" }}>
        {!user ? (
          <>
            <button onClick={() => nav("/login")}>Login</button>
            <button onClick={() => nav("/register")}>Register</button>
          </>
        ) : (
          <>
            <span style={{ marginRight: 8 }}>
              Hi, {user.name} ({user.role})
            </span>
            <button
              onClick={() => {
                logout();
                nav("/");
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
