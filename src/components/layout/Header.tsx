import { NavLink } from "react-router-dom";
export function Header() {
  return (
    <header className="bg-red-400 fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-6xl border flex items-center justify-between p-4 h-16 ">
        <picture>
          <source
            srcSet="/icons/alexdev.svg"
            media="(min-width: 768px)"
            type="image/svg+xml"
            className="w-full"
          />
          <img
            src="/icons/alexdev-mob.svg"
            alt="alex-logo"
            className="h-10 w-auto"
          />
        </picture>
        <nav className="flex gap-6 justify-between">
          <NavLink to="/">Mis consultas</NavLink>
          <NavLink to="/">Mis vuelos</NavLink>
        </nav>
      </div>
    </header>
  );
}
