import React, { useEffect, useState } from "react";
import API from "../api";

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    copiesTotal: 1,
    description: "",
    isbn: "",
  });

  const fetchBooks = async () => {
    const res = await API.get("/books");
    setBooks(res.data.books || res.data);
  };
  const fetchLoans = async () => {
    const res = await API.get("/loans");
    setLoans(res.data);
  };

  useEffect(() => {
    fetchBooks();
    fetchLoans();
  }, []);

  const createBook = async (e) => {
    e.preventDefault();
    try {
      await API.post("/books", {
        ...form,
        copiesTotal: Number(form.copiesTotal),
      });
      setForm({
        title: "",
        author: "",
        category: "",
        copiesTotal: 1,
        description: "",
        isbn: "",
      });
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete book?")) return;
    await API.delete(`/books/${id}`);
    fetchBooks();
  };

  const overdueReport = async () => {
    const res = await API.get("/loans", { params: { overdueOnly: "true" } });
    setLoans(res.data);
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <section>
        <h3>Create Book</h3>
        <form
          onSubmit={createBook}
          style={{ display: "grid", gap: 8, maxWidth: 400 }}
        >
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          <input
            placeholder="ISBN"
            value={form.isbn}
            onChange={(e) => setForm({ ...form, isbn: e.target.value })}
          />
          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            placeholder="Copies total"
            type="number"
            value={form.copiesTotal}
            onChange={(e) => setForm({ ...form, copiesTotal: e.target.value })}
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <button type="submit">Create</button>
        </form>
      </section>

      <section>
        <h3>Books</h3>
        <ul>
          {books.map((b) => (
            <li key={b._id}>
              {b.title} — {b.author} — {b.copiesAvailable}/{b.copiesTotal}
              <button
                style={{ marginLeft: 8 }}
                onClick={() => deleteBook(b._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Loans</h3>
        <button onClick={overdueReport}>Show Overdue Only</button>
        <ul>
          {loans.map((l) => (
            <li key={l._id}>
              {l.book?.title} — user: {l.user?.name} — borrowed:{" "}
              {new Date(l.borrowedAt).toLocaleDateString()} — due:{" "}
              {new Date(l.dueDate).toLocaleDateString()}
              {l.overdueDays ? (
                <strong> — Overdue {l.overdueDays} days</strong>
              ) : (
                ""
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
