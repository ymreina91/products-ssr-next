import Link from "next/link";

export default function NotFound() {
    return (
        <div role="alert" className="flex flex-col items-center justify-center min-h-screen p-24">
            <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
            <p className="text-red-500 mb-4">El producto que estás buscando no existe o ha sido eliminado.</p>
            <Link href="/">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Volver al inicio
                </button>
            </Link>
        </div>
    );
}