import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center space-y-6">

      <div className="flex justify-center">
        <Image
          src="/maphoto.jpeg"
          alt="Photo de profil"
          width={180}
          height={180}
          className="rounded-full shadow-xl border-4 border-white"
        />
      </div>

      <h1 className="text-5xl font-bold text-gray-800">
        Khardiata Ba
      </h1>

      <p className="text-gray-500 text-lg max-w-xl mx-auto">
        Développeuse Web passionnée par la création 
        d’interfaces modernes, douces et performantes 
        avec React et Next.js.
      </p>

      <div>
        <a
          href="/projects"
          className="bg-rose-400 text-white px-6 py-3 rounded-full shadow-md hover:bg-rose-500 transition"
        >
          Voir mes projets
        </a>
      </div>

    </div>
  );
}