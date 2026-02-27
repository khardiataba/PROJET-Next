// Composant Footer affiché en bas de toutes les pages
export default function Footer() {
  return (
    <footer className="bg-black text-white text-center p-5 mt-10">
      {/* Copyright dynamique */}
      <p>
        © {new Date().getFullYear()} Khardiata Ba. Tous droits réservés.
      </p>
    </footer>
  );
}