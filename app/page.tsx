import { MoreVertical, ExternalLink } from 'lucide-react';

export default function Home() {
  // Lista de links para facilitar a manutenção
  const links = [
    //{ label: "Acesse meu site", url: "https://seusite.com" },
    { label: "Meu whatsApp (zap)", url: "https://wa.me/5581999317477" },
    { label: "Facebook Quadro de Reboco", url: "https://facebook.com/quadrodereboco" },
    { label: "Pinterest Quadro de reboco", url: "https://br.pinterest.com/quadroderebocoal/" },
    { label: "Meu canal no Youtube", url: "https://www.youtube.com/@alexandrelourencoquadroder6036" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center bg-white p-6 font-sans">
      
      {/* Header com a Foto de Perfil */}
      <div className="mt-10 mb-8 flex flex-col items-center">
        <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-gray-100 shadow-sm">
          {/* Coloque a foto do seu pai na pasta public/perfil.jpg */}
          <img 
            src="/perfil.jpg" 
            alt="Foto de Perfil" 
            className="h-full w-full object-cover"
          />
        </div>
        <h1 className="mt-4 text-xl font-bold text-gray-900">@quadrodereboco</h1>
      </div>

      {/* Lista de Botões */}
      <div className="w-full max-w-md space-y-4">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between rounded-xl bg-[#4ade80] px-6 py-5 text-gray-900 transition-all hover:scale-[1.02] hover:bg-[#3ecb73] active:scale-95 shadow-sm"
          >
            {/* O texto fica centralizado */}
            <span className="flex-1 text-center font-semibold text-lg">
              {link.label}
            </span>
            
            {/* Ícone lateral igual ao do print */}
            <MoreVertical size={20} className="text-black/30 group-hover:text-black/60" />
          </a>
        ))}
      </div>

      {/* Footer Simples */}
      <footer className="mt-auto py-8 text-sm text-gray-400">
        Desenvolvido por eg
      </footer>
    </main>
  );
}