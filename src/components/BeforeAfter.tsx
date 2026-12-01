
import Image from "next/image";

export default function BeforeAfter() {
  return (
    <section
      id="realisations"
      className="px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-vert">
<<<<<<< HEAD
            Notre travail
=======
            Mon travail
>>>>>>> 4d9eaf2 (Ajoute le composant BeforeAfter pour afficher des réalisations avant et après nettoyage)
          </p>
          <h2 className="text-3xl font-semibold text-vert md:text-4xl">
            Quelques réalisations
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
<<<<<<< HEAD
            Découvrez le résultat de nos interventions à travers
=======
            Découvrez le résultat de mes interventions à travers
>>>>>>> 4d9eaf2 (Ajoute le composant BeforeAfter pour afficher des réalisations avant et après nettoyage)
            quelques exemples avant et après nettoyage.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/realisations/tombe-avant.jpeg"
                alt="Sépulture avant intervention"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-black/70 px-4 py-2 text-sm text-white">
                Avant
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/realisations/tombe-apres.jpeg"
                alt="Sépulture après nettoyage et entretien"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-vert px-4 py-2 text-sm text-white">
                Après
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
