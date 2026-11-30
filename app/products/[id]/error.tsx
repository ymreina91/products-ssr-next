'use client';

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div role="alert" className="flex flex-col items-center justify-center min-h-screen p-24">
      <h1 className="text-2xl font-bold mb-4">No pudimos cargar este producto</h1>
      <p className="text-red-500 mb-4">Ocurrió un problema al consultar la información. Inténtalo de nuevo.</p>
      <button
        onClick={reset}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Reintentar
      </button>
    </div>
  );
}