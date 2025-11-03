import React, { useEffect, useState } from "react";
import API from "../api";

export default function UserDashboard() {
  const [loans, setLoans] = useState([]);

  const fetchLoans = async () => {
    const res = await API.get("/loans/me");
    setLoans(res.data);
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const returnLoan = async (id) => {
    try {
      await API.post(`/loans/return/${id}`);
      fetchLoans();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>My Account</h2>
      <h3>My Borrowed Books</h3>
      <ul>
        {loans.map((l) => (
          <li key={l._id}>
            {l.book.title} — Borrowed:{" "}
            {new Date(l.borrowedAt).toLocaleDateString()} — Due:{" "}
            {new Date(l.dueDate).toLocaleDateString()}
            {l.returnedAt ? (
              <span>
                {" "}
                — Returned: {new Date(l.returnedAt).toLocaleDateString()}
              </span>
            ) : (
              <button
                style={{ marginLeft: 8 }}
                onClick={() => returnLoan(l._id)}
              >
                Return
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
