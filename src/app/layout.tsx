import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Khardiata Ba | Développeuse Web",
  description: "Portfolio officiel de Khardiata Ba, développeuse React et Next.js",
  keywords: ["React", "Next.js", "Développeuse web", "Portfolio"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-gradient-to-br from-rose-50 via-white to-purple-50 min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-grow container mx-auto px-6 py-10">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}