import { Link } from "@tanstack/react-router";

const navLinks = [
  { label: "Ringkasan", to: "/" },
  { label: "Komplain Saat Ini", to: "/complaint" },
  { label: "Pusat Resolusi", to: "/resolution" },
] as const;

export function Navbar() {
  return (
    <nav className="flex items-center fixed top-0 w-full justify-between z-10 px-12 py-6 border-b border-border bg-white">
      <span className="text-lg font-bold">PantaUlasan-AI</span>

      <ul className="flex items-center gap-10 list-none m-0 p-0">
        {navLinks.map((link) => {
          return (
            <li key={link.to}>
              <Link
                to={link.to}
                className="text-sm text-foreground no-underline py-1 transition-colors [&.active]:font-bold [&.active]:underline [&.active]:underline-offset-4"
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="w-[120px]" />
    </nav>
  );
}
