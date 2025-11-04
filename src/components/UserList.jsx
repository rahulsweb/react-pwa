import React, { useEffect, useState } from "react";
import { useIndexedDB } from "../hooks/useIndexedDB";

export default function UserList() {
  const { getAll, addItem, updateItem, deleteItem, clearAll } = useIndexedDB();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", email: "", username: "" });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  // 🔹 Load users from IndexedDB first, then API (if online)
  useEffect(() => {
    (async () => {
      const localData = await getAll();
      if (localData.length > 0) {
        // Sort by latest first (descending by ID)
        const sortedLocal = localData.sort((a, b) => b.id - a.id);
        setUsers(sortedLocal);
        setLoading(false);
      }

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const apiData = await res.json();
        // Sort API data by latest first too
        const sortedApi = apiData.sort((a, b) => b.id - a.id);
        if (localData.length === 0) {
          await clearAll();
          for (const user of sortedApi) await addItem(user);
          setUsers(sortedApi);
        }
      } catch {
        console.warn("Offline mode: using IndexedDB data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 🧠 Simulated API delay
  const simulateApiCall = (method, body) =>
    new Promise((resolve) => setTimeout(() => resolve({ success: true, body }), 400));

  // 🟢 Add or Update user
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    let updatedList;
    if (form.id) {
      await simulateApiCall("PUT", form);
      await updateItem(form);
      updatedList = users.map((u) => (u.id === form.id ? form : u));
    } else {
      const newUser = { ...form, id: Date.now() };
      await simulateApiCall("POST", newUser);
      await addItem(newUser);
      // Show latest first
      updatedList = [newUser, ...users];
    }

    setUsers(updatedList.sort((a, b) => b.id - a.id)); // sort again for safety
    setForm({ id: null, name: "", email: "", username: "" });
  };

  // ✏️ Edit
  const handleEdit = (user) => setForm(user);

  // 🗑 Delete
  const handleDelete = async (id) => {
    await simulateApiCall("DELETE", id);
    await deleteItem(id);
    setUsers(users.filter((u) => u.id !== id));
  };

  // 📄 Pagination
  const totalPages = Math.ceil(users.length / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const paginatedUsers = users
    .sort((a, b) => b.id - a.id)
    .slice(startIndex, startIndex + recordsPerPage);

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4 text-center">👥 PWA User Manager</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-lg shadow p-4 mb-6"
      >
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded p-2 mb-2"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded p-2 mb-2"
        />
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full border rounded p-2 mb-2"
        />
        <button
          type="submit"
          className={`w-full ${
            form.id ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
          } text-white py-2 rounded`}
        >
          {form.id ? "Update User" : "Add User"}
        </button>
      </form>

      {/* Table */}
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="overflow-x-auto w-full max-w-5xl bg-white rounded-lg shadow">
          <table className="min-w-full table-auto text-sm">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">#</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Username</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user, i) => (
                <tr key={user.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{startIndex + i + 1}</td>
                  <td className="px-4 py-2 break-words">{user.name}</td>
                  <td className="px-4 py-2 break-words">{user.email}</td>
                  <td className="px-4 py-2 break-words">{user.username}</td>
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => handleEdit(user)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 py-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded disabled:opacity-50"
            >
              ⬅ Prev
            </button>
            <span className="text-sm font-semibold">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded disabled:opacity-50"
            >
              Next ➡
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
