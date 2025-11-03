import React, { useEffect, useState, useContext } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { user } = useContext(AuthContext);
  const nav = useNavigate();
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get(`/books/${id}`)
      .then((r) => setBook(r.data))
      .catch(() => {});
  }, [id]);

  const borrow = async () => {
    try {
      if (!user) return nav("/login");
      const res = await API.post("/loans/borrow", { bookId: id, days: 14 });
      setMsg(
        "Borrowed! Due: " + new Date(res.data.dueDate).toLocaleDateString()
      );
    } catch (err) {
      setMsg(err.response?.data?.message || "Error borrowing");
    }
  };

  if (!book) return <div>Loading...</div>;
  return (
    <div>
      <h2>{book.title}</h2>
      <p>
        <strong>Author:</strong> {book.author}
      </p>
      <p>
        <strong>Category:</strong> {book.category}
      </p>
      <p>
        <strong>Available:</strong> {book.copiesAvailable}/{book.copiesTotal}
      </p>
      <p>{book.description}</p>

      <button disabled={book.copiesAvailable <= 0} onClick={borrow}>
        Borrow
      </button>
      {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
    </div>
  );
}
