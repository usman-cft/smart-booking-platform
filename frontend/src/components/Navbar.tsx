import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const links = [
  { to: "/", label: "Events", end: true },
  { to: "/mine", label: "My events", end: false },
  { to: "/create", label: "Create", end: false },
];

// Top bar of every logged-in page: name, links, and log out.
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 py-6">
      <span className="font-display text-2xl uppercase tracking-[0.3em] text-white">
        OneMore
      </span>

      <nav className="flex items-center gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-white text-navy"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-4 text-sm">
        <span className="hidden text-white/60 sm:inline">Hej, {user?.name}</span>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full border border-white/20 px-4 py-2 font-medium text-white transition hover:border-pop hover:text-pop"
        >
          Log out
        </button>
      </div>
    </header>
  );
}
