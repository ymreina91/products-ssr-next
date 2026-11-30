import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col p-24">
      <h1>Catálogo de productos</h1>
      <Link href="/products/1">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Ver producto
        </button>
      </Link>
    </main>     
  );
}
