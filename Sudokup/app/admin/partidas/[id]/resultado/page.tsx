import { obterPartidaPorId } from '@/services/partidas-service';
import { LancamentoResultadoMobile } from '@/components/partidas/lancamento-resultado-mobile';
import { notFound } from 'next/navigation';

export const revalidate = 0;

export default async function ResultadoPartidaAdminPage({ params }: { params: { id: string } }) {
  const partida = await obterPartidaPorId(params.id);

  if (!partida) {
    notFound();
  }

  return (
    <div className="py-4">
      <LancamentoResultadoMobile partida={partida} />
    </div>
  );
}
