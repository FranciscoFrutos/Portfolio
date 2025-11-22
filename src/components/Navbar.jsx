import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Proyectos", path: "/projects" },
    { name: "Sobre mí", path: "/about" },
    { name: "Contacto", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-neutral-900 border-b border-neutral-800 sticky top-0 z-50 shadow-lg">
      <div className="max-w-4xl mx-auto flex justify-center gap-8 p-4 text-sm sm:text-base font-medium">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`relative transition-all duration-200 hover:text-indigo-400 hover:scale-105 ${
              location.pathname === link.path
                ? "text-indigo-400 before:absolute before:-bottom-1 before:left-0 before:w-full before:h-[2px] before:bg-indigo-400 before:rounded"
                : "text-neutral-300"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
