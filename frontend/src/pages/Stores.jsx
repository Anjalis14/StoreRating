import { useEffect, useState } from "react";
import api from "../api/axios";
import StoreCard from "../components/StoreCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState("");
  const [minStars, setMinStars] = useState("");
  const { user } = useAuth();

  const load = async () => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (minStars) params.set("minStars", minStars);
    const { data } = await api.get(`/stores?${params.toString()}`);
    setStores(data);
  };

  useEffect(() => { load(); }, []);

  const rate = async (storeId, stars) => {
    await api.post("/ratings", { storeId, stars });
    await load();
  };

  return (
    <div>
      <div className="flex gap-3 mb-4">
        <input className="border p-2 rounded w-full" placeholder="Search stores..." value={q} onChange={e=>setQ(e.target.value)} />
        <select className="border p-2 rounded" value={minStars} onChange={e=>setMinStars(e.target.value)}>
          <option value="">All</option>
          <option value="4">≥ 4★</option>
          <option value="3">≥ 3★</option>
          <option value="2">≥ 2★</option>
          <option value="1">≥ 1★</option>
        </select>
        <button onClick={load} className="px-3 py-2 rounded bg-black text-white">Apply</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {stores.map(s => (
          <StoreCard key={s._id} store={s} onRate={user ? (n)=>rate(s._id, n) : null} />
        ))}
      </div>
    </div>
  );
}
