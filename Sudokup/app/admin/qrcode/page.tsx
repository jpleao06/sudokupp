'use client';

import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AdminQRCodePage() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [publicUrl, setPublicUrl] = useState<string>('');

  useEffect(() => {
    const origin = window.location.origin;
    const targetUrl = `${origin}/`;
    setPublicUrl(targetUrl);

    QRCode.toDataURL(targetUrl, {
      width: 400,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
      .then(url => setQrDataUrl(url))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">QR Code Oficial</h1>
        <p className="text-[#86868B] text-sm mt-1">
          Divulgue no ginásio para acesso instantâneo da torcida.
        </p>
      </div>

      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-8 shadow-2xl space-y-6 flex flex-col items-center">
        <div className="p-4 bg-white rounded-3xl shadow-xl">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR Code SUDOKUP" className="w-56 h-56 object-contain" />
          ) : (
            <div className="w-56 h-56 flex items-center justify-center text-black font-semibold">
              Gerando...
            </div>
          )}
        </div>

        <div className="text-xs text-[#86868B]">
          Link: <strong className="text-white font-semibold">{publicUrl}</strong>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 w-full">
          {qrDataUrl && (
            <a
              href={qrDataUrl}
              download="qrcode-sudokup-4-edicao.png"
              className="bg-[#0071E3] hover:bg-[#0077ED] text-white font-bold text-xs px-5 py-3 rounded-full shadow-md shadow-blue-500/20 flex items-center space-x-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Baixar Imagem PNG</span>
            </a>
          )}
          <Link
            href="/"
            target="_blank"
            className="bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] font-semibold text-xs px-5 py-3 rounded-full border border-white/[0.08] flex items-center space-x-1.5 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Testar Link</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
