import Image from "next/image";

export const dynamic = "force-dynamic";

export default function Projects() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
        Mes Projets
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
          <Image
            src="/ecommerce.gif"
            alt="Projet 1"
            width={500}
            height={300}
            className="rounded-xl"
          />
          <h3 className="text-xl font-semibold mt-4 text-gray-800">
            Boutique en ligne
          </h3>
          <p className="text-gray-500 mt-2">
            Application e-commerce moderne avec React.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
          <Image
            src="/music_appli.png"
            alt="Projet 2"
            width={500}
            height={300}
            className="rounded-xl"
          />
          <h3 className="text-xl font-semibold mt-4 text-gray-800">
            Application musicale
          </h3>
          <p className="text-gray-500 mt-2">
            Lecteur musical interactif utilisant une API.
          </p>
        </div>

      </div>
    </div>
  );
}