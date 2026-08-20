import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0E14] flex flex-col items-center justify-center p-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-black text-2xl mb-4 border border-blue-500/40">
        404
      </div>
      <h1 className="text-3xl font-black text-white">Página Não Encontrada</h1>
      <p className="text-gray-400 text-sm mt-2 max-w-md">
        A página ou recurso que você está procurando não existe ou foi movido.
      </p>
      <Link
        href="/"
        className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs px-6 py-3 rounded-xl shadow-lg shadow-blue-900/40"
      >
        VOLTAR PARA O INÍCIO
      </Link>
    </div>
  );
}
