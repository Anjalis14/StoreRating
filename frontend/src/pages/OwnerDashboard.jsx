import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stores, setStores] = useState([]);

  const load = async () => {
    const { data } = await api.get("/stores");
    setStores(data.filter(s => s.owner === user?.id || s.owner?._id === user?.id));
  };

  const create = async (e) => {
    e.preventDefault();
    await api.post("/stores", { name, description });
    setName(""); setDescription("");
    await load();
  };

  const remove = async (id) => {
    await api.delete(`/stores/${id}`);
    await load();
  };

  useEffect(() => { if (user) load(); }, [user]);

  if (user?.role !== "owner" && user?.role !== "admin") {
    return <div className="text-red-600">Only owners/admins can access this page.</div>;
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-3">Owner Dashboard</h1>
      <form onSubmit={create} className="flex gap-2 mb-4">
        <input className="border p-2 rounded w-64" placeholder="Store name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="border p-2 rounded w-full" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        <button className="px-3 py-2 rounded bg-black text-white">Create</button>
      </form>

      <div className="space-y-2">
        {stores.map(s => (
          <div key={s._id} className="p-3 rounded border bg-white flex items-center justify-between">
            <div>
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-600">{s.description}</div>
            </div>
            <button onClick={()=>remove(s._id)} className="px-3 py-1 rounded bg-red-100 text-red-700">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
