import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Menú principal</h1>

      <div className="grid grid-cols-2 gap-4">
        <Link
          href="/latinovaUno"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 1
        </Link>
        <Link
          href="/latinovaDos"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 2
        </Link>
        <Link
          href="/latinovaTres"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 3
        </Link>
        <Link
          href="/latinovaCuatro"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 4
        </Link>
        <Link
          href="/latinovaCinco"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 5
        </Link>
        <Link
          href="/latinovaSeis"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 6
        </Link>
        <Link
          href="/latinovaSiete"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 7
        </Link>
        <Link
          href="/latinovaOcho"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 8
        </Link>
        <Link
          href="/latinovaNueve"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 9
        </Link>
        <Link
          href="/latinovaDiez"
          className="bg-blue-500 text-white py-3 px-6 rounded-lg text-center hover:bg-blue-600 transition"
        >
          Página 10
        </Link>
      </div>
    </main>
  );
}
