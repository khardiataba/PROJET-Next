import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-5">
        
        <h1 className="text-xl font-bold text-rose-400">
          Khardiata
        </h1>

        <div className="space-x-6 text-gray-600 font-medium">
          <Link href="/" className="hover:text-rose-400 transition">
            Accueil
          </Link>
          <Link href="/about" className="hover:text-rose-400 transition">
            À propos
          </Link>
          <Link href="/projects" className="hover:text-rose-400 transition">
            Projets
          </Link>
          <Link href="/contact" className="hover:text-rose-400 transition">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}