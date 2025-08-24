import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-white border-b sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">StoreRatings</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:underline">Stores</Link>
          {user?.role === "owner" && <Link to="/owner" className="hover:underline">Owner</Link>}
          {user?.role === "admin" && <Link to="/admin" className="hover:underline">Admin</Link>}
          {!user ? (
            <>
              <Link to="/login" className="hover:underline">Log in</Link>
              <Link to="/signup" className="px-3 py-1 rounded bg-black text-white">Sign up</Link>
            </>
          ) : (
            <button onClick={logout} className="px-3 py-1 rounded bg-gray-200">Logout ({user.name})</button>
          )}
        </div>
      </div>
    </nav>
  );
}
