import React, { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [q, setQ] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const fetchBooks = async () => {
    const res = await API.get("/books", {
      params: { q, available: availableOnly ? "true" : undefined },
    });
    setBooks(res.data.books || res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const search = async (e) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div>
      <h2>Books</h2>
      <form
        onSubmit={search}
        style={{ display: "flex", gap: 8, alignItems: "center" }}
      >
        <input
          placeholder="Search title, author, isbn"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
          />{" "}
          Available only
        </label>
        <button type="submit">Search</button>
      </form>
      <ul>
        {books.map((b) => (
          <li key={b._id}>
            <Link to={`/book/${b._id}`}>{b.title}</Link> — {b.author} —
            Available: {b.copiesAvailable}/{b.copiesTotal}
          </li>
        ))}
      </ul>
    </div>
  );
}
