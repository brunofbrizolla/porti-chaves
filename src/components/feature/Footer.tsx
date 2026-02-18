import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-segredo-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>

            <div className="mb-6">
              <img src="/images/logo/PTC_logo_hd.webp" alt="Portichaves Logo" className="h-12 w-auto" />
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Serviços de chaveiro e serralheiro urgente em Portimão. Abertura de portas, mudança de fechaduras e sistemas de segurança com rapidez e profissionalismo.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/portichavesptc/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full hover:bg-segredo-yellow transition-colors cursor-pointer">
                <i className="ri-instagram-line"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Home</Link></li>
              <li><Link to="/sobre" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Sobre nós</Link></li>
              <li><Link to="/contato" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Contactos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li><Link to="/abertura-portas" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Abertura de Portas</Link></li>
              <li><Link to="/mudanca-fechaduras" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Mudança de Fechaduras</Link></li>
              <li><Link to="/reparacao-fechaduras" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Reparação de Fechaduras</Link></li>
              <li><Link to="/abertura-carros" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Abertura de Carros</Link></li>
              <li><Link to="/programacao-comandos" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Programação de Comandos</Link></li>
              <li><Link to="/cilindros-porta-blindada" className="text-gray-400 hover:text-segredo-yellow transition-colors text-sm cursor-pointer">Portas Blindadas</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contactos</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <i className="ri-phone-line text-segredo-yellow mt-0.5"></i>
                <a href="tel:+351966054800" className="text-gray-400 hover:text-segredo-yellow transition-colors cursor-pointer">966 054 800</a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <i className="ri-phone-fill text-segredo-yellow mt-0.5"></i>
                <a href="tel:+351282457107" className="text-gray-400 hover:text-segredo-yellow transition-colors cursor-pointer">282 457 107</a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <i className="ri-mail-line text-segredo-yellow mt-0.5"></i>
                <a href="mailto:portichavesptc@hotmail.com" className="text-gray-400 hover:text-segredo-yellow transition-colors cursor-pointer">portichavesptc@hotmail.com</a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <i className="ri-time-line text-segredo-yellow mt-0.5"></i>
                <span className="text-gray-400">Atendimento 24h</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <i className="ri-map-pin-line text-segredo-yellow mt-0.5"></i>
                <span className="text-gray-400">R. Coronel Armando da Silva Maçanita, Lote 6 R/C Esq. 8500-383 Portimão</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-4">
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs text-gray-400">
              <Link to="/politica-privacidade" className="hover:text-segredo-yellow transition-colors cursor-pointer whitespace-nowrap">Política de Privacidade</Link>
              <Link to="/politica-cookies" className="hover:text-segredo-yellow transition-colors cursor-pointer whitespace-nowrap">Política de Cookies</Link>
              <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="hover:text-segredo-yellow transition-colors cursor-pointer whitespace-nowrap">Livro de Reclamações</a>
              <Link to="/areas-atendimento" className="hover:text-segredo-yellow transition-colors cursor-pointer whitespace-nowrap">Áreas de Atendimento</Link>
            </div>
            <span className="text-xs text-gray-400">
              Site desenvolvido por <a href="https://api.whatsapp.com/send/?phone=351938602478&text=Ol%C3%A1%2C%20tenho%20interesse%20em%20criar%20um%20site&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="hover:text-segredo-yellow transition-colors cursor-pointer">Foture Marketing</a>
            </span>
          </div>



          <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} PORTICHAVES. Todos os direitos reservados.</p>
            <p className="mt-2 text-sm">
              Site desenvolvido por <a href="https://api.whatsapp.com/send/?phone=351938602478&text=Ol%C3%A1%2C%20tenho%20interesse%20em%20criar%20um%20site&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-segredo-yellow hover:text-white transition-colors">Foture Marketing</a>
            </p>
          </div>
        </div>
      </div >
    </footer >
  );
}
