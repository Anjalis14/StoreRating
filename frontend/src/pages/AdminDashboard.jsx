import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const load = async () => {
    const [u, s] = await Promise.all([
      api.get("/admin/users"),
      api.get("/admin/stores"),
    ]);
    setUsers(u.data);
    setStores(s.data);
  };

  const removeUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    await load();
  };

  useEffect(() => { if (user?.role === "admin") load(); }, [user]);

  if (user?.role !== "admin") return <div className="text-red-600">Admins only.</div>;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <h2 className="font-bold text-lg mb-2">Users</h2>
        <div className="space-y-2">
          {users.map(u => (
            <div key={u._id} className="p-3 border rounded bg-white flex items-center justify-between">
              <div>
                <div className="font-semibold">{u.name} <span className="text-xs px-2 py-0.5 rounded bg-gray-100">{u.role}</span></div>
                <div className="text-sm text-gray-600">{u.email}</div>
              </div>
              <button onClick={()=>removeUser(u._id)} className="px-3 py-1 rounded bg-red-100 text-red-700">Delete</button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-bold text-lg mb-2">Stores</h2>
        <div className="space-y-2">
          {stores.map(s => (
            <div key={s._id} className="p-3 border rounded bg-white flex items-center justify-between">
              <div>
                <div className="font-semibold">{s.name}</div>
                <div className="text-sm text-gray-600">{s.description}</div>
                <div className="text-xs text-gray-500">Owner: {s.owner?.name} ({s.owner?.email})</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
