import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { signup } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup({ name, email, password, role });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-2xl shadow">
      <h1 className="text-2xl font-bold mb-4">Sign up</h1>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input className="border p-2 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 rounded" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <select className="border p-2 rounded" value={role} onChange={e=>setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="owner">Owner</option>
          <option value="admin">Admin</option>
        </select>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="bg-black text-white rounded p-2">Create account</button>
      </form>
    </div>
  );
}
